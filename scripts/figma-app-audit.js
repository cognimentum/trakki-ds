// Figma app-file audit — READ-ONLY. Paste into `use_figma` against the app
// file (fileKey in CLAUDE.md). It checks how the screens *use* the library;
// figma-doc-audit.js checks the library's own doc pages. Run it after every
// library publish the app file accepted, and before a commit that touches
// the app file. It returns findings; it never edits.
//
// Checks:
//  1. Phone screens use phone variants — on a phone-width screen, no
//     instance has a `Width` property set to Wide (variants don't follow
//     the frame's Layout mode).
//  2. Library only — every instance comes from the published library
//     (remote), never a local copy.
//  3. Collapsed text — no visible text layer squashed below 4px tall
//     (a fixed-height frame around Fill text).

const PHONE_MAX = 430; // widest phone screen we design for

const findings = [];
const add = (check, msg) => findings.push(`[${check}] ${msg}`);
const screens = { phone: 0, wide: 0 };

for (const page of figma.root.children) {
  await page.loadAsync();
  for (const screen of page.children.filter((n) => n.type === 'FRAME' || n.type === 'SECTION')) {
    const isPhone = screen.type === 'FRAME' && screen.width <= PHONE_MAX;
    if (screen.type === 'FRAME') screens[isPhone ? 'phone' : 'wide']++;
    const where = `${page.name} → ${screen.name}`;

    for (const inst of screen.findAllWithCriteria({ types: ['INSTANCE'] })) {
      // Only top-level instances: nested ones belong to their component
      if (inst.parent?.type === 'INSTANCE' || inst.id.startsWith('I')) continue;
      const main = await inst.getMainComponentAsync();
      if (!main) continue;

      // 2. Library only
      if (!main.remote) add('local', `${where}: "${inst.name}" is a local component, not the library's`);

      // 1. Phone variants on phone screens
      const width = Object.entries(inst.componentProperties).find(([k, v]) => k.split('#')[0] === 'Width' && v.type === 'VARIANT');
      if (isPhone && width && width[1].value !== 'Phone') add('variant', `${where}: "${inst.name}" is Width=${width[1].value} on a phone screen`);
    }

    // 3. Collapsed text
    for (const t of screen.findAllWithCriteria({ types: ['TEXT'] })) {
      if (t.visible && t.characters.trim() && t.height < 4) add('collapsed', `${where}: text "${t.characters.slice(0, 30)}" is ${Math.round(t.height)}px tall`);
    }
  }
}

return { screens, findings: findings.length ? findings : ['no findings'] };
