// Turns the Vitest JSON report into the status file the docs site reads: one entry per recipe
// (tests/unit/<recipe>.test.js), with the result of every test.
// Usage: node status.mjs <vitest-results.json> <output.json> [commit]
import { readFileSync, writeFileSync } from 'node:fs';
import { basename } from 'node:path';

const [input, output, commit = ''] = process.argv.slice(2);
const results = JSON.parse(readFileSync(input, 'utf8'));

const recipes = {};
for (const file of results.testResults) {
    const slug = basename(file.name).replace(/\.test\.[cm]?[jt]s$/, '');
    const tests = file.assertionResults.map((test) => ({
        suite: test.ancestorTitles.join(' › '),
        name: test.title,
        status: 'passed' === test.status ? 'passed' : 'failed',
        // The first lines of the failure are enough to see what went wrong.
        error: test.failureMessages.length ? test.failureMessages[0].replace(/\u001b\[[0-9;]*m/g, '').split('\n').slice(0, 6).join('\n') : null,
    }));
    // A file that did not even load (syntax error, missing import) has no test: it still counts as a failure.
    if (!tests.length) tests.push({ suite: '', name: 'the test file could not run', status: 'failed', error: (file.message || '').replace(/\u001b\[[0-9;]*m/g, '').split('\n').slice(0, 6).join('\n') });
    const failed = tests.filter((test) => 'failed' === test.status).length;
    recipes[slug] = { status: failed ? 'failed' : 'passed', passed: tests.length - failed, failed, total: tests.length, tests };
}

writeFileSync(output, JSON.stringify({ updated: new Date().toISOString(), commit, recipes }, null, 1));
console.log(`${Object.keys(recipes).length} recipe(s): ${Object.entries(recipes).map(([slug, r]) => `${slug} ${r.status}`).join(', ')}`);
