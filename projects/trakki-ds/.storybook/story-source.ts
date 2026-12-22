// The code shown under each story in Storybook's docs.
//
// Storybook writes it by reading the story file without running it, so it
// can't follow a loop, a helper function or a shared constant. It happens in
// two steps, so nothing incomplete goes unseen:
//
// 1. markIncomplete (server, main.ts) puts a note in every example Storybook
//    couldn't finish. The note is also in the data file other tools can read.
// 2. storySource (page, preview.ts) runs the story, fills the example in with
//    its real markup and data, and only then removes the note.

const NOTE = "// Incomplete example: Storybook couldn't read part of this story.";

const UNREAD =
  /Incomplete snippet: (?:(?!Incomplete snippet: )[\s\S])*?(?:could not be resolved statically|declares no such input)\./g;

export function markIncomplete(story: { snippet?: string; warning?: string }): void {
  if (!story.snippet) return;
  // Text the reader copies into a class: `readonly` keeps 'small' as 'small',
  // where a plain field becomes any string and fails Angular's type check.
  story.snippet = story.snippet.replace(/^ {2}(\w+ = ')/gm, '  readonly $1');

  const rest = story.warning?.replace(UNREAD, '').trim();
  if (rest === story.warning) return;
  story.warning = rest || undefined;
  story.snippet += `\n\n${NOTE}`;
}

type Args = Record<string, unknown>;
interface StoryContext {
  args: Args;
  originalStoryFn: (args: Args, context: StoryContext) => unknown;
}

const TAG = /<\/?[a-z][\w-]*(?:"[^"]*"|'[^']*'|[^>"'])*>/gi;
const VOID = /^<(input|br|hr|img)\b/i;

/** One tag per line, indented; an element that only holds text stays on one line. */
export function indentMarkup(markup: string, level = 2): string {
  const parts: string[] = [];
  let end = 0;
  for (const tag of markup.matchAll(TAG)) {
    parts.push(markup.slice(end, tag.index), tag[0]);
    end = tag.index + tag[0].length;
  }
  parts.push(markup.slice(end));
  const tokens = parts.map((part) => part.replace(/\s+/g, ' ').trim()).filter(Boolean);

  const lines: string[] = [];
  for (let i = 0; i < tokens.length; i++) {
    const token = tokens[i];
    const closes = token.startsWith('</');
    const opens = /^<[a-z]/i.test(token) && !token.endsWith('/>') && !VOID.test(token);
    if (closes) level--;
    let line = token;
    if (opens && tokens[i + 1]?.startsWith('</')) line += tokens[++i];
    else if (opens && !tokens[i + 1]?.startsWith('<') && tokens[i + 2]?.startsWith('</')) line += tokens[++i] + tokens[++i];
    else if (opens) level++;
    lines.push('  '.repeat(opens && line === token ? level - 1 : level) + line);
  }
  return lines.join('\n');
}

/** A value as it would be typed inside a double-quoted Angular binding. */
export function literal(value: unknown): string {
  if (typeof value === 'string') return `'${value.replace(/\\/g, '\\\\').replace(/'/g, "\\'").replace(/"/g, '&quot;')}'`;
  if (Array.isArray(value)) return `[${value.map(literal).join(', ')}]`;
  if (value && typeof value === 'object' && Object.getPrototypeOf(value) === Object.prototype) {
    const entries = Object.entries(value).filter(([, v]) => v !== undefined);
    return `{ ${entries.map(([key, v]) => `${/^\w+$/.test(key) ? key : literal(key)}: ${literal(v)}`).join(', ')} }`;
  }
  if (value === null || ['number', 'boolean', 'undefined'].includes(typeof value)) return String(value);
  throw new Error('No way to write this value in a template');
}

/** Whether every name the markup binds to is a field of the example's class. */
function isSelfContained(markup: string, classCode: string): boolean {
  const fields = [...classCode.matchAll(/^ {2}(?:readonly )?(\w+)(?: =|\()/gm)].map(([, name]) => name);
  const known = new Set([...fields, 'true', 'false', 'null', 'undefined', '$event']);
  const expressions = [...markup.matchAll(/[\])]="([^"]*)"|\{\{(.*?)\}\}|@\w+ ?\((.*?)\) ?\{/gs)].map((m) => m[1] ?? m[2] ?? m[3]);
  return expressions.every((expression) => {
    const code = expression.replace(/&quot;/g, '').replace(/'(?:[^'\\]|\\.)*'/g, '').replace(/\.\w+|[\w$]+\s*:/g, '');
    return (code.match(/[a-z_$][\w$]*/gi) ?? []).every((name) => known.has(name));
  });
}

/** Lists of objects get one item per line, so long data stays readable. */
function binding(name: string, value: unknown): string {
  const isList = Array.isArray(value) && value.some((item) => item && typeof item === 'object');
  const text = isList ? `[\n${value.map((item) => `        ${literal(item)},`).join('\n')}\n      ]` : literal(value);
  return `      [${name}]="${text}"`;
}

/** The story's real markup, or its component with the real args. */
function realMarkup(shown: string, context: StoryContext): string | undefined {
  const { template } = context.originalStoryFn(context.args, context) as { template?: string };
  if (template) return indentMarkup(template);

  const tag = shown.match(/<([\w-]+)/)?.[1];
  if (!tag) return undefined;
  const args = Object.entries(context.args).filter(([, value]) => value !== undefined && typeof value !== 'function');
  return `    <${tag}\n${args.map(([name, value]) => binding(name, value)).join('\n')}\n    />`;
}

export function storySource(code: string, context: StoryContext): string {
  if (!code.includes(NOTE)) return code;
  const parts = code.replace(NOTE, '').trimEnd().match(/^([\s\S]*?template: `)([\s\S]*)(`,\n\}\)[\s\S]*)$/);
  if (!parts) return code;
  const [, before, shown, after] = parts;
  try {
    const markup = realMarkup(shown, context);
    if (!markup || !isSelfContained(markup, after)) return code;
    return `${before}\n${markup.replace(/[`\\]|\$\{/g, '\\$&')}${after}`;
  } catch {
    return code;
  }
}
