import { Application } from '@hotwired/stimulus';

/**
 * Mounts a Stimulus controller on markup written like the Twig component renders it, and returns what tests need.
 * Each test file builds its own markup (it mirrors the template of the recipe) and calls `start`.
 */
export async function start(html, identifier, controller, { narrow = false } = {}) {
    window.matchMedia = (query) => ({
        matches: narrow,
        media: query,
        addEventListener() {},
        removeEventListener() {},
    });
    document.body.innerHTML = html;
    const application = Application.start();
    application.register(identifier, controller);
    // Stimulus connects controllers in a microtask: wait for it.
    await new Promise((resolve) => setTimeout(resolve, 0));
    const element = document.querySelector(`[data-controller~="${identifier}"]`);

    return {
        application,
        element,
        controller: application.getControllerForElementAndIdentifier(element, identifier),
        stop: () => application.stop(),
    };
}

export const tick = (ms = 0) => new Promise((resolve) => setTimeout(resolve, ms));
