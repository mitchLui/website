import path from 'node:path';
import { chromium } from 'playwright';
import { buildDirectory, serveBuild } from './serve-build.mjs';

const server = await serveBuild();
const browser = await chromium.launch();
const page = await browser.newPage();
await page.emulateMedia({ media: 'print', colorScheme: 'light' });
await page.goto(`${server.origin}/cv/`, { waitUntil: 'networkidle' });
await page.evaluate(() => document.fonts.ready);
await page.pdf({ path: path.join(buildDirectory, 'cv.pdf'), format: 'A4', printBackground: true, tagged: true });
await browser.close();
server.close();
