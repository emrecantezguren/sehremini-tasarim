// node kaynak/uret.mjs          → bütün tasarımlar
// node kaynak/uret.mjs 1        → yalnız 1. tasarım
import fs from 'node:fs';
import path from 'node:path';
import { KOK } from './ortak.mjs';

const istenen = process.argv[2];
for (const n of [1, 2, 3]) {
  if (istenen && +istenen !== n) continue;
  const giris = path.join(KOK, `kaynak/tasarim-${n}/site.mjs`);
  if (!fs.existsSync(giris)) continue;
  fs.rmSync(path.join(KOK, `tasarim-${n}`), { recursive: true, force: true });
  const { uret } = await import(giris);
  console.log(`tasarim-${n}: ${await uret()} sayfa`);
}
