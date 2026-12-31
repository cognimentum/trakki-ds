import type { Preview } from '@storybook/angular-vite';
import { STORY_RENDERED } from 'storybook/internal/core-events';
import { addons } from 'storybook/preview-api';

/**
 * Makes `parameters.pseudo` (forced hover, active and focus) work in
 * `npm run a11y:test`, so axe checks those states too.
 *
 * The pseudo-states addon looks for `#storybook-root` and waits for
 * STORY_RENDERED. A Vitest run has neither, so every story showed its resting
 * state and a contrast failure on a pressed button passed unseen.
 */
const inVitest = (import.meta as { env?: Record<string, unknown> }).env?.['VITEST_STORYBOOK'] !== undefined;

export const nameRoot: Preview['beforeEach'] = ({ canvasElement, parameters }) => {
  if (!inVitest || !parameters['pseudo']) return;
  canvasElement.id = 'storybook-root';
  return () => canvasElement.removeAttribute('id');
};

export const applyForcedStates: Preview['afterEach'] = async ({ canvasElement, parameters, id }) => {
  if (!inVitest || !parameters['pseudo']) return;
  addons.getChannel().emit(STORY_RENDERED, id);
  // The addon adds its classes in a timeout, then colours may transition.
  await new Promise((resolve) => setTimeout(resolve, 50));
  await Promise.allSettled(document.getAnimations().map((a) => (a.effect?.getTiming().iterations === Infinity ? null : a.finished)));

  const forced = canvasElement.querySelector('[class*="pseudo-"]') ?? canvasElement.matches('[class*="pseudo-"]');
  const rewritten = [...document.styleSheets].some((sheet) => [...sheet.cssRules].some((rule) => rule.cssText.includes('.pseudo-')));
  if (!forced || !rewritten) throw new Error(`Forced states didn't apply in ${id}, so axe would only check the resting state.`);
};
