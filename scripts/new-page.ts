#!/usr/bin/env tsx
// Usage: npm run gen:page -- Login login
import fs from 'fs';
import path from 'path';

const [name, folder] = process.argv.slice(2);
if (!name || !folder) {
  console.error('Usage: npm run gen:page -- <PageName> <folder>   e.g. npm run gen:page -- Login login');
  process.exit(1);
}

const root = path.join(__dirname, '..');
const className = `${name}Page`;
const pageFile = path.join(root, 'pages', `${className}.ts`);
const specFile = path.join(root, 'tests', folder, `${folder}.spec.ts`);

const pageTemplate = `import type { Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class ${className} extends BasePage {
  constructor(page: Page) {
    super(page);

    // ---------- Locators ----------
    // this.exampleButton = page.getByRole('button', { name: 'Example' });
  }

  // ---------- Actions ----------
  async open(): Promise<void> {
    await this.goto('/');
  }
}
`;

const specTemplate = `import { test } from '../../fixtures/baseFixture';
import { ${className} } from '../../pages/${className}';

test.describe('${name} page', () => {
  let ${name[0].toLowerCase() + name.slice(1)}Page: ${className};

  test.beforeEach(async ({ page }) => {
    ${name[0].toLowerCase() + name.slice(1)}Page = new ${className}(page);
  });

  test('example test', { tag: '@smoke' }, async () => {
    // TODO: write steps using ${name[0].toLowerCase() + name.slice(1)}Page methods
  });
});
`;

function write(file: string, content: string): void {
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
