const { readdirSync, readFileSync, writeFileSync } = require('node:fs');
const { join } = require('node:path');
const { Script } = require('node:vm');

for (const root of process.argv.slice(2)) {
  const cases = join(root, 'case-studies');
  const template = new Script(readFileSync(join(cases, 'case-study.js'), 'utf8'));

  for (const entry of readdirSync(cases, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue;

    const markup = { innerHTML: '' };
    const classes = new Set();
    const document = {
      documentElement: {},
      body: { classList: { toggle: (name, enabled) => enabled ? classes.add(name) : classes.delete(name) } },
      querySelector: (selector) => selector === '#case-study' ? markup : null
    };
    template.runInNewContext({
      document,
      location: { pathname: `/case-studies/${entry.name}/` },
      window: { localStorage: { getItem: () => 'en' } }
    }, { timeout: 1000 });

    const page = join(cases, entry.name, 'index.html');
    const source = readFileSync(page, 'utf8');
    const body = /<body(?: class="[^"]*")?><main id="case-study">[\s\S]*?<\/main>/;
    if (!body.test(source) || !markup.innerHTML.includes('<h1>')) {
      throw new Error(`Could not prerender ${page}`);
    }

    const content = markup.innerHTML.replace(/[ \t]+$/gm, '');
    writeFileSync(page, source.replace(body, () =>
      `<body class="${[...classes].join(' ')}"><main id="case-study">${content}</main>`
    ));
  }
}
