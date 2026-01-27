import fs from 'fs';
import path from 'path';

export function loadJson<T>(relativePath: string): T {
  const fullPath = path.resolve(process.cwd(), relativePath);
  const file = fs.readFileSync(fullPath, 'utf-8');
  return JSON.parse(file) as T;
}
