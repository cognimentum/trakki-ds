// Run with: npm run tokens:test
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { transform, tokenFor, cssNameFromCodeSyntax } from './sync-tokens.mjs';

const prim = (n, t, v, s, w) => ({ n, c: 'Primitives', t, v: [v], s, w: `var(--trakki-${w})` });

test('aliases become DTCG references and keep their Figma code syntax', () => {
  const token = tokenFor({ n: 'action/primary', t: 'COLOR', s: ['ALL_FILLS'], w: 'var(--trakki-color-action-primary)' }, '{colour/neutral/900}');
  assert.equal(token.$value, '{colour.neutral.900}');
  assert.equal(token.$extensions['com.figma'].codeSyntax.web, '--trakki-color-action-primary');
});

test('FLOAT types follow scopes: dimensions get px, weights stay unitless', () => {
  assert.deepEqual(
    [tokenFor({ n: 'spacing/8', t: 'FLOAT', s: ['GAP'], w: 'var(--trakki-space-8)' }, 8).$value,
     tokenFor({ n: 'w', t: 'FLOAT', s: ['FONT_WEIGHT'], w: 'var(--trakki-w)' }, 600).$value],
    ['8px', 600],
  );
});

test('refuses to guess: unknown FLOAT scope, missing code syntax, unknown collection or mode', () => {
  assert.throws(() => tokenFor({ n: 'x', t: 'FLOAT', s: ['OPACITY'], w: 'var(--trakki-x)' }, 1), /isn't a known/);
  assert.throws(() => cssNameFromCodeSyntax(undefined, 'x'), /code syntax/);
  assert.throws(() => transform({ collections: [{ name: 'Mystery', modes: ['Mode 1'] }], variables: [] }), /Unknown collection/);
  assert.throws(() => transform({ collections: [{ name: 'Tokens', modes: ['Sepia'] }], variables: [] }), /Unknown mode/);
});

test('multi-mode collections split into one file per mode', () => {
  const raw = {
    collections: [{ name: 'Primitives', modes: ['Mode 1'] }, { name: 'Tokens', modes: ['Light', 'Dark'] }],
    variables: [
      prim('colour/white', 'COLOR', '#FFFFFF', ['ALL_SCOPES'], 'color-white'),
      prim('colour/black', 'COLOR', '#000000', ['ALL_SCOPES'], 'color-black'),
      { n: 'surface/default', c: 'Tokens', t: 'COLOR', v: ['{colour/white}', '{colour/black}'], s: ['FRAME_FILL'], w: 'var(--trakki-color-surface-default)' },
    ],
  };
  const files = transform(raw);
  assert.equal(files['tokens.json'].surface.default.$value, '{colour.white}');
  assert.equal(files['tokens.dark.json'].surface.default.$value, '{colour.black}');
});

test('dangling aliases fail loudly', () => {
  const raw = {
    collections: [{ name: 'Sizing', modes: ['Default'] }],
    variables: [{ n: 'gap/m', c: 'Sizing', t: 'FLOAT', v: ['{spacing/16}'], s: ['GAP'], w: 'var(--trakki-space-gap-m)' }],
  };
  assert.throws(() => transform(raw), /unknown variable/);
});

test('the Theme collection writes one file per mode', () => {
  const raw = {
    collections: [{ name: 'Primitives', modes: ['Mode 1'] }, { name: 'Theme', modes: ['TTC base', 'Line 1'] }],
    variables: [
      prim('colour/black', 'COLOR', '#000000', ['ALL_SCOPES'], 'color-black'),
      prim('colour/yellow/500', 'COLOR', '#F8C300', ['ALL_SCOPES'], 'color-yellow-500'),
      { n: 'theme/block', c: 'Theme', t: 'COLOR', v: ['{colour/black}', '{colour/yellow/500}'], s: ['FRAME_FILL'], w: 'var(--trakki-theme-block)' },
    ],
  };
  const files = transform(raw);
  assert.equal(files['theme.base.json'].theme.block.$value, '{colour.black}');
  assert.equal(files['theme.line-1.json'].theme.block.$value, '{colour.yellow.500}');
});

test('braces in descriptions are neutralised so Style Dictionary does not read them as references', () => {
  const token = tokenFor({ n: 'theme/x', t: 'COLOR', s: ['ALL_FILLS'], w: 'var(--trakki-theme-x)', d: 'Use {hue}-100 on light blocks' }, '#FFFFFF');
  assert.equal(token.$description, 'Use ‹hue›-100 on light blocks');
});

test('the Layout collection writes Phone and Wide files', () => {
  const raw = {
    collections: [{ name: 'Primitives', modes: ['Mode 1'] }, { name: 'Layout', modes: ['Phone', 'Wide'] }],
    variables: [
      prim('spacing/16', 'FLOAT', 16, ['GAP'], 'space-16'),
      prim('spacing/64', 'FLOAT', 64, ['GAP'], 'space-64'),
      { n: 'layout/gutter', c: 'Layout', t: 'FLOAT', v: ['{spacing/16}', '{spacing/64}'], s: ['GAP'], w: 'var(--trakki-layout-gutter)' },
    ],
  };
  const files = transform(raw);
  assert.equal(files['layout.phone.json'].layout.gutter.$value, '{spacing.16}');
  assert.equal(files['layout.wide.json'].layout.gutter.$value, '{spacing.64}');
});
