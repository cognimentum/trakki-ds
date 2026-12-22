import type { Meta, StoryObj } from '@storybook/angular-vite';

const meta: Meta = {
  title: 'Foundations/Themes',
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Contextual themes from the Figma **Theme** collection (project-spec §1). **TTC base** is the default; a ' +
          'section about a specific line sets `data-line="1"` … `"5"`. Every theme defines the same tokens — ' +
          '`--trakki-theme-block`, `-on-block`, `-track`, `-accent`, `-subtle` and the on-colour button pair — so one ' +
          'pattern renders in every line colour. Use the **Theme** toolbar to switch the Playground.',
      },
    },
  },
};
export default meta;
type Story = StoryObj;

const hero = (title: string, sub: string) => `
  <section style="position: relative; overflow: hidden; display: flex; flex-direction: column; gap: 16px;
                  padding: 48px 32px; background: var(--trakki-theme-block); color: var(--trakki-theme-on-block);
                  font-family: var(--trakki-font-family-body), system-ui, sans-serif;">
    <div aria-hidden="true" style="position: absolute; top: 0; bottom: 0; right: 64px; width: 16px; background: var(--trakki-theme-track);"></div>
    <div aria-hidden="true" style="position: absolute; top: 48px; right: 48px; width: 48px; height: 48px; box-sizing: border-box;
                                   border-radius: 50%; background: var(--trakki-color-white); border: 10px solid var(--trakki-theme-track);"></div>
    <h2 style="margin: 0; font: 700 64px/72px var(--trakki-font-family-heading), sans-serif; max-width: calc(100% - 120px);">${title}</h2>
    <p style="margin: 0; font-size: 18px; line-height: 28px;">${sub}</p>
    <div style="display: flex; gap: 8px; margin-top: 8px;">
      <span style="padding: 16px 32px; font: 600 18px/24px var(--trakki-font-family-body), sans-serif;
                   background: var(--trakki-theme-block-action); color: var(--trakki-theme-block-action-text);">Plan trip</span>
      <span style="padding: 16px 32px; font: 600 18px/24px var(--trakki-font-family-body), sans-serif;
                   background: var(--trakki-theme-block-action-secondary); color: var(--trakki-theme-block-action-secondary-text);">Service alerts</span>
    </div>
  </section>`;

/** One Bold hero, themed by the toolbar. (The on-colour buttons here are a static preview — the Button component doesn't have an on-colour mode yet.) */
export const Playground: Story = {
  render: () => ({ template: hero('Plan your trip', 'Real-time arrivals for every station on the subway.') }),
};

const lines: [string, string, string][] = [
  ['base', 'TTC base', 'Plan your trip'],
  ['1', 'Line 1', 'Yonge–University'],
  ['2', 'Line 2', 'Bloor–Danforth'],
  ['3', 'Line 3', 'Scarborough'],
  ['4', 'Line 4', 'Sheppard'],
  ['5', 'Line 5', 'Eglinton'],
];

/** The same markup six times; each wrapper only sets a different data-line. */
export const AllThemes: Story = {
  render: () => ({
    template: `
      <div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(460px, 1fr)); gap: 24px;">
        ${lines.map(([line, label, title]) => `<div data-line="${line}">${hero(title, label)}</div>`).join('')}
      </div>`,
  }),
};
