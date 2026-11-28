/**
 * Okafor Household Budget Site Builder
 * 
 * This entry builds the Okafor Household Budget web application for the Okafor family
 * (Amina & Chidi, kids Ada 8 and Obi 5) for November 2026.
 * 
 * Build Process:
 * - Creates the output directory and copies the frontend app files (`app/`) and screenshots (`screenshots/`).
 * - Generates and writes the structured dossier containing application metadata, file summaries, and screenshot data.
 * 
 * Key Financial Figures (November 2026):
 * - Income: $5,400.00
 * - Spending: $4,215.60
 * - Savings: $620.00
 * - Left Unassigned: $564.40
 */

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(out, { recursive: true });
cpSync(join(here, 'app'), join(out, 'app'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });

// Generate and write the build dossier containing application metadata, file inventories, and screenshot summaries
writeFileSync(
  join(out, 'dossier.json'),
  buildDossier(out, { text_max_bytes: 163840, screenshots: { max: 4, max_bytes: 262144 }, app_max_files: 993, app_max_bytes: 16777216 }),
);
