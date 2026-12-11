import fs from 'node:fs';
import path from 'node:path';

/** Ścieżka wewnętrzna z uwzględnieniem BASE_URL (strona działa też pod /nazwa-repo/). */
export function u(p = ''): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const clean = p.replace(/^\//, '');
  return `${base}/${clean}`;
}

/** Czy zdjęcie zostało już wgrane do public/zdjecia/ (sprawdzane przy każdym buildzie). */
export function photoExists(file: string): boolean {
  return fs.existsSync(path.join(process.cwd(), 'public', 'zdjecia', file));
}
