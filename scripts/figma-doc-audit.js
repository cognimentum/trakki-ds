// Figma doc-page audit — READ-ONLY. Paste into `use_figma` with PAGE_ID set
// to one component page's id (quick reference in docs/figma-build-notes.md).
// Run it on the edited page after every component change, and on every
// component page before a commit. It returns findings; it never edits.
//
// Checks:
//  1. Property links — every variant links the set's TEXT properties
//     (cloned variants silently drop them).
//  1b. Descriptions — every component has one, and so does every slot.
//  2. Specs tokens — every token name written in Specs / Accessibility
//     exists as a variable (or text style).
//  3. Bound but undocumented — variables the components use that Specs
//     never mentions (informational).
//  4. Contrast numbers — listed for review; they must come from a
//     calculation, never be typed from memory.
//  5. Stations — each section's station is centred on its heading.
//  6. Clipping — focus rings (drop-shadow spread) cut by a clipping parent.
//  6b. Mobile-first — every pattern page shows a Phone frame.
//  7. Header — title and status badges, to compare with the code.
//  8. Code row — the selectors and inputs it names, to grep in the repo.

const PAGE_ID = 'PAGE_ID';

const page = await figma.getNodeByIdAsync(PAGE_ID);
await figma.setCurrentPageAsync(page);
const findings = [];
const add = (check, msg) => findings.push(`[${check}] ${msg}`);

const vars = await figma.variables.getLocalVariablesAsync();
const varNames = new Set(vars.map((v) => v.name));
const styleNames = new Set((await figma.getLocalTextStylesAsync()).map((s) => s.name));
const varName = async (id) => (await figma.variables.getVariableByIdAsync(id))?.name;

const doc = page.children.find((n) => /Documentation|Motif/.test(n.name)) ?? page.children[0];
const sets = page.findAllWithCriteria({ types: ['COMPONENT_SET'] });
const singles = page.findAllWithCriteria({ types: ['COMPONENT'] }).filter((c) => c.parent?.type !== 'COMPONENT_SET');

// 1. Property links
for (const set of sets) {
  const textProps = Object.entries(set.componentPropertyDefinitions).filter(([, d]) => d.type === 'TEXT').map(([k]) => k);
  for (const v of set.children) {
    const refs = new Set(v.findAll((n) => n.type === 'TEXT' && !n.id.startsWith('I')).map((t) => t.componentPropertyReferences?.characters).filter(Boolean));
    const missing = textProps.filter((p) => !refs.has(p));
    if (missing.length) add('links', `${set.name} / ${v.name}: not linked to ${missing.map((m) => m.split('#')[0]).join(', ')}`);
  }
}

// 1b. Descriptions — every component (set) has one; every slot has one
// (Figma only lets slots carry a per-property description)
for (const c of [...sets, ...singles]) {
  if (!c.description?.trim()) add('description', `${c.name}: no component description`);
  for (const [k, d] of Object.entries(c.componentPropertyDefinitions)) {
    if (d.type === 'SLOT' && !d.description?.trim()) add('description', `${c.name} / ${k.split('#')[0]}: slot has no description`);
  }
}

// Text of a section by title
const body = doc.findOne((n) => n.name === 'Body');
const sections = body ? body.children : [];
const sectionText = (title) => {
  // the section's own name, or any title-sized text equal to the title
  // (older pages have no Heading wrapper)
  const s = sections.find((x) => x.name === title || x.findOne((n) => n.type === 'TEXT' && n.characters === title));
  return s ? s.findAll((n) => n.type === 'TEXT').map((t) => t.characters).join('\n') : '';
};
// Specs, or Code on pattern pages, or all text on a motif page
const specs = sectionText('Specs') || sectionText('Code') || doc.findAll((n) => n.type === 'TEXT').map((t) => t.characters).join('\n');
const access = sectionText('Accessibility');

// 2. Token names written in Specs / Accessibility must exist
const tokenLike = /\b([a-z][a-z0-9-]*(?:\/[a-z0-9-]+)+)\b/g;
// ignore plain-English slashes ("top/bottom"): only names under a known
// token group (text/, surface/, input/…) count
const groups = new Set([...varNames].map((v) => v.split('/')[0]));
const mentioned = new Set();
for (const txt of [specs, access]) for (const m of txt.matchAll(tokenLike)) mentioned.add(m[1]);
for (const name of mentioned) {
  if (!groups.has(name.split('/')[0])) continue;
  if (varNames.has(name) || styleNames.has(name)) continue;
  // allow family shorthands like feedback/* or input/padding-x
  if ([...varNames].some((v) => v.startsWith(name + '/'))) continue;
  add('specs', `"${name}" is not a variable or text style`);
}

// 3. Bound variables the components use but Specs never mentions
const bound = new Set();
const collect = async (node) => {
  for (const [k, v] of Object.entries(node.boundVariables ?? {})) {
    for (const ref of Array.isArray(v) ? v : [v]) if (ref?.id) bound.add(await varName(ref.id));
  }
  for (const p of [...(node.fills ?? []), ...(node.strokes ?? [])]) if (p.boundVariables?.color) bound.add(await varName(p.boundVariables.color.id));
  if ('children' in node) for (const c of node.children) if (c.type !== 'INSTANCE') await collect(c);
};
for (const c of [...sets.flatMap((s) => s.children), ...singles]) await collect(c);
// typography/* sit behind text styles, which Specs names instead
// Shorthand counts: "badge/size/small · default · large" documents
// badge/size/default when its group and its last part both appear.
const documented = (n) => {
  const txt = `${specs}\n${access}`;
  if (txt.includes(n)) return true;
  const parts = n.split('/');
  const last = parts.pop();
  return txt.includes(parts.join('/')) && new RegExp(`\\b${last}\\b`).test(txt);
};
const undocumented = [...bound].filter((n) => n && !n.startsWith('typography/') && !documented(n));
if (undocumented.length) add('bound', `used but not in Specs: ${undocumented.sort().join(', ')}`);

// 4. Contrast numbers to review
const ratios = [...`${access}\n${specs}`.matchAll(/(\d+(?:\.\d+)?)(?:–(\d+(?:\.\d+)?))?:1(?!\d)/g)].map((m) => m[0]);
if (ratios.length) add('contrast', `review against a calculation: ${ratios.join(', ')}`);

// 5. Stations centred on their section headings
const stations = doc.children.filter((c) => c.name.startsWith('Station')).sort((a, b) => a.y - b.y);
if (sections.length && stations.length !== sections.length) add('stations', `${stations.length} stations for ${sections.length} sections`);
const docY = doc.absoluteTransform[1][2];
sections.forEach((s, i) => {
  const h = s.findOne((n) => n.name === 'Heading');
  if (!h || !stations[i]) return;
  const want = Math.round(h.absoluteTransform[1][2] - docY + h.height / 2 - stations[i].height / 2);
  if (Math.abs(stations[i].y - want) > 1) add('stations', `${s.name}: station at ${stations[i].y}, heading wants ${want}`);
});

// 6. Focus rings cut by a clipping parent
const ringed = doc.findAll((n) => 'effects' in n && n.effects?.some((e) => e.type === 'DROP_SHADOW' && e.spread > 0 && e.visible !== false));
for (const n of ringed) {
  const spread = Math.max(...n.effects.map((e) => e.spread || 0));
  const box = n.absoluteBoundingBox;
  if (!box) continue;
  for (let p = n.parent; p && p !== doc; p = p.parent) {
    if (!p.clipsContent || p.type === 'COMPONENT_SET' || p.type === 'COMPONENT') continue;
    const pb = p.absoluteBoundingBox;
    if (pb && (box.x - spread < pb.x - 0.5 || box.y - spread < pb.y - 0.5 || box.x + box.width + spread > pb.x + pb.width + 0.5 || box.y + box.height + spread > pb.y + pb.height + 0.5)) {
      add('clipping', `ring on "${n.name}" cut by "${p.name}"`);
      break;
    }
  }
}

// 6b. Mobile-first — a pattern page (Code section, no Specs) shows at
// least one frame in Layout = Phone mode
if (sections.some((s) => s.name === 'Code') && !sections.some((s) => s.name === 'Specs')) {
  const layout = (await figma.variables.getLocalVariableCollectionsAsync()).find((c) => c.name === 'Layout');
  const phone = layout?.modes.find((m) => m.name === 'Phone')?.modeId;
  const hasPhone = phone && doc.findOne((n) => n.explicitVariableModes?.[layout.id] === phone);
  if (!hasPhone) add('mobile', 'pattern page has no Phone frame (Layout = Phone)');
}

// 7. Header, 8. Code row
const header = doc.findOne((n) => n.type === 'INSTANCE' && n.name === 'Component Header');
const headerProps = header ? Object.fromEntries(Object.entries(header.componentProperties).filter(([, v]) => v.type === 'TEXT' || v.type === 'BOOLEAN').map(([k, v]) => [k.split('#')[0], v.value])) : {};
const selectors = [...new Set([...specs.matchAll(/<(trakki-[a-z-]+)/g)].map((m) => m[1]))];
const directives = [...new Set([...specs.matchAll(/\b(trakki[A-Z][A-Za-z]+)\b/g)].map((m) => m[1]))];

return {
  page: page.name,
  findings: findings.length ? findings : ['no findings'],
  header: { Title: headerProps.Title, Status: headerProps.Status, 'Figma status': headerProps['Figma status'], 'Code status': headerProps['Code status'], 'Code done': headerProps['Code done'] },
  code: { selectors, directives },
};
