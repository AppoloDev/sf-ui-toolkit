// Turns the Playwright JSON report into the status file the docs site reads (visual.json): one entry per recipe
// (tests/visual/<recipe>.spec.ts), one test per spec and project. Recipes that were not run keep their previous entry.
// Usage: node status.mjs <results.json> <previous visual.json or -> <output.json> [commit]
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { basename } from 'node:path';

const [input, previous, output, commit = ''] = process.argv.slice(2);
const report = JSON.parse(readFileSync(input, 'utf8'));
const old = previous !== '-' && existsSync(previous) ? JSON.parse(readFileSync(previous, 'utf8')) : { recipes: {} };
const clean = (text) => (text ?? '').replace(/\u001b\[[0-9;]*m/g, '').split('\n').filter(Boolean).slice(0, 6).join('\n');

const recipes = {};
const walk = (suite) => {
    for (const spec of suite.specs ?? []) {
        const slug = basename(spec.file).replace(/\.spec\.[cm]?[jt]s$/, '');
        recipes[slug] ??= { tests: [] };
        for (const test of spec.tests) {
            const last = test.results.at(-1);
            const skipped = 'skipped' === test.status;
            const passed = 'expected' === test.status || 'flaky' === test.status;
            recipes[slug].tests.push({
                suite: test.projectName,
                name: spec.title,
                status: skipped ? 'skipped' : (passed ? 'passed' : 'failed'),
                error: passed || skipped ? null : clean(last?.error?.message ?? last?.errors?.[0]?.message ?? test.status),
            });
        }
    }
    (suite.suites ?? []).forEach(walk);
};
(report.suites ?? []).forEach(walk);

for (const recipe of Object.values(recipes)) {
    recipe.failed = recipe.tests.filter((test) => 'failed' === test.status).length;
    recipe.passed = recipe.tests.filter((test) => 'passed' === test.status).length;
    recipe.total = recipe.tests.length;
    recipe.status = recipe.failed ? 'failed' : 'passed';
}

writeFileSync(output, JSON.stringify({ updated: new Date().toISOString(), commit, recipes: { ...old.recipes, ...recipes } }, null, 1));
console.log(Object.entries(recipes).map(([slug, r]) => `${slug} ${r.status} (${r.passed}/${r.total})`).join(', ') || 'no spec ran');
