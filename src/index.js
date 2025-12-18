import bcrypt from 'bcrypt';
import path from 'path';
import dotenv from 'dotenv';
import fs from "fs";
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);


const initEnv = () => {
  const environment = process.env.NODE_ENV || 'development';

  const envFileMap = {
    production: '.env.production',
    development: '.env.development',
    domain: '.env.domain'
  };

  const envFileName = envFileMap[environment];
  const envPath = path.resolve(__dirname, '..', envFileName);

  if (fs.existsSync(envPath)) {
    dotenv.config({ path: envPath });
    console.log(`Config loaded: ${envFileName}`);
  } else {
    console.error(`Error: File ${envFileName} not found at ${envPath}`);
  }

  console.log(`CURRENT MODE: ${process.env.MODE}`);
  console.log('-'.repeat(50));
};

const PASSWORDS = [
  'pass1', 'superSecret', 'admin123', 'qwerty', '12345678',
  'myPassword', 'testPass', 'webDev2025', 'secureOne', 'loginPass',
  'hardToGuess', 'simpleOne', 'lastPass13'
];

const SALT_ROUNDS = 10;

const hashPassword = async (password, index) => {
  const start = performance.now();
  
  await bcrypt.hash(password, SALT_ROUNDS);
  
  const end = performance.now();
  const duration = (end - start).toFixed(2);

  console.log(`Password #${index + 1} ("${password}") hashed in: ${duration} ms`);
  return duration;
};

const runHashingDemo = async () => {
  console.log(`Starting encryption of ${PASSWORDS.length} passwords...`);
  
  const promises = PASSWORDS.map((pwd, idx) => hashPassword(pwd, idx));
  await Promise.all(promises);
  
  console.log('-'.repeat(50));
  console.log('All passwords hashed.');
};

const main = async () => {
  initEnv();
  await runHashingDemo();
};

main();
