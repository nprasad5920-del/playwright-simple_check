#!/usr/bin/env node
// Usage: npm run gen:page -- Login login
//        (PageName)        (folder under tests/, lowercase)
// Creates pages/<PageName>Page.js and tests/<folder>/<folder>.spec.js. Never overwrites.
const fs = require('fs');
const path = require('path');

const [name, folder] = process.argv.slice(2);
if (!name || !folder) {
  console.error('Usage: npm run gen:page -- <PageName> <folder>   e.g. npm run gen:page -- Login login');
  process.exit(1);
}

const root = path.join(__dirname, '..');
const className = `${name}Page`;
const pageFile = path.join(root, 'pages', `${className}.js`);
const specFile = path.join(root, 'tests', folder, `${folder}.spec.js`);

const pageTemplate = `const { BasePage } = require('./BasePage');

// ALL locators and actions of the ${name} page live here, nowhere else.
class ${className} extends BasePage {
  constructor(page) {
    super(page);

    // ---------- Locators ----------
    // this.exampleButton = page.getByRole('button', { name: 'Example' });
  }

  // ---------- Actions ----------
  async open() {
    await this.goto('/');
  }
}

module.exports = { ${className} };
`;

const specTemplate = `const { test, expect } = require('../../fixtures/baseFixture');
const { ${className} } = require('../../pages/${className}');

test.describe('${name} page', () => {
  /** @type {${className}} */
  let ${name[0].toLowerCase() + name.slice(1)}Page;

  test.beforeEach(async ({ page }) => {
    ${name[0].toLowerCase() + name.slice(1)}Page = new ${className}(page);
  });

  test('example test', { tag: '@smoke' }, async () => {
    // TODO: write steps using ${name[0].toLowerCase() + name.slice(1)}Page methods and locators
  });
});
`;

function write(file, content) {
  if (fs.existsSync(file)) {
    console.log(`SKIPPED (already exists): ${path.relative(root, file)}`);
    return;
  }
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, content);
  console.log(`CREATED: ${path.relative(root, file)}`);
}

write(pageFile, pageTemplate);
write(specFile, specTemplate);
