import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DB_PATH = path.join(__dirname, '..', 'data', 'db.json');

const defaultDB = {
  doubts: [],
  quizScores: [],
  profiles: []
};

export function readDB() {
  try {
    if (!fs.existsSync(DB_PATH)) {
      writeDB(defaultDB);
      return structuredClone(defaultDB);
    }
    const raw = fs.readFileSync(DB_PATH, 'utf-8');
    return { ...structuredClone(defaultDB), ...JSON.parse(raw || '{}') };
  } catch (error) {
    console.error('Could not read database file:', error);
    return structuredClone(defaultDB);
  }
}

export function writeDB(data) {
  fs.mkdirSync(path.dirname(DB_PATH), { recursive: true });
  fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2));
}

export function addItem(collection, item) {
  const db = readDB();
  if (!Array.isArray(db[collection])) db[collection] = [];
  db[collection].unshift(item);
  writeDB(db);
  return item;
}
