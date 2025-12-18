import fs from 'fs';
import fsPromises from 'fs/promises';
import path from 'path';
import os from 'os';

console.log('=== System Info ===');
console.log(`Platform: ${os.platform()}`);
console.log(`OS Type: ${os.type()}`);
console.log(`Home Dir: ${os.homedir()}`);
const freeMemGB = (os.freemem() / 1024 ** 3).toFixed(2);
console.log(`Free Memory: ${freeMemGB} GB`);
console.log(os.networkInterfaces());
console.log('===================\n');

const SYSTEM_FILES = new Set([
  '.git', 
  'node_modules', 
  'package.json', 
  'package-lock.json', 
  'fileManager.js',
  'yarn.lock'
]);

const isSystemFile = (filePath) => {
  return SYSTEM_FILES.has(path.basename(filePath));
};

const toJson = (content) => 
  (typeof content === 'object' ? JSON.stringify(content, null, 2) : String(content));

const cleanText = (text) => 
  text.replace(/\d+/g, '').toLowerCase();


export const fileSystemSync = {
  
  writeToFile(filePath, content) {
    try {
      fs.writeFileSync(filePath, toJson(content));
      console.log(`[SYNC] Written to ${filePath}`);
    } catch (err) {
      console.error(`[SYNC] Write error: ${err.message}`);
    }
  },

  readFromFile(filePath) {
    try {
      const data = fs.readFileSync(filePath, 'utf8');
      console.log(`[SYNC] Read from ${filePath}`);
      return data;
    } catch (err) {
      console.error(`[SYNC] Read error: ${err.message}`);
      return null;
    }
  },

  updateFile(filePath, newContent) {
    this.writeToFile(filePath, newContent);
    console.log(`[SYNC] Updated ${filePath}`);
  },

  clearFile(filePath) {
    this.writeToFile(filePath, '');
    console.log(`[SYNC] Cleared ${filePath}`);
  },

  removeNoise(filePath) {
    try {
      const content = this.readFromFile(filePath);
      if (content !== null) {
        const cleaned = cleanText(content);
        this.writeToFile(filePath, cleaned);
        console.log(`[SYNC] Noise removed from ${filePath}`);
      }
    } catch (err) {
      console.error(`[SYNC] Noise removal error: ${err.message}`);
    }
  },

  copyFile(sourcePath, destPath) {
    try {
      fs.copyFileSync(sourcePath, destPath);
      console.log(`[SYNC] Copied ${sourcePath} -> ${destPath}`);
    } catch (err) {
      console.error(`[SYNC] Copy error: ${err.message}`);
    }
  },

  createFolder(folderPath) {
    if (!fs.existsSync(folderPath)) {
      try {
        fs.mkdirSync(folderPath, { recursive: true });
        console.log(`[SYNC] Created folder ${folderPath}`);
      } catch (err) {
        console.error(`[SYNC] Mkdir error: ${err.message}`);
      }
    }
  },

  deleteFolder(folderPath) {
    if (fs.existsSync(folderPath)) {
      try {
        fs.rmSync(folderPath, { recursive: true, force: true });
        console.log(`[SYNC] Deleted folder ${folderPath}`);
      } catch (err) {
        console.error(`[SYNC] RmDir error: ${err.message}`);
      }
    }
  },

  listFiles(dirPath = './') {
    try {
      const items = fs.readdirSync(dirPath, { withFileTypes: true });
      
      for (const item of items) {
        const fullPath = path.join(dirPath, item.name);
        if (isSystemFile(fullPath)) continue;

        if (item.isDirectory()) {
          this.listFiles(fullPath);
        } else {
          console.log(`[SYNC] ${fullPath}`);
        }
      }
    } catch (err) {
      console.error(`[SYNC] List error: ${err.message}`);
    }
  },

  // Очистка проекта (удаляет всё, кроме системных файлов)
  cleanProject(dirPath = './') {
    try {
      const items = fs.readdirSync(dirPath, { withFileTypes: true });

      for (const item of items) {
        const fullPath = path.join(dirPath, item.name);
        if (isSystemFile(fullPath)) continue;

        fs.rmSync(fullPath, { recursive: true, force: true });
        console.log(`[SYNC] Deleted: ${fullPath}`);
      }
    } catch (err) {
      console.error(`[SYNC] Clean error: ${err.message}`);
    }
  }
};


export const fileSystemAsync = {

  async writeToFile(filePath, content) {
    try {
      await fsPromises.writeFile(filePath, toJson(content));
      console.log(`[ASYNC] Written to ${filePath}`);
    } catch (err) {
      console.error(`[ASYNC] Write error: ${err.message}`);
    }
  },

  async readFromFile(filePath) {
    try {
      const data = await fsPromises.readFile(filePath, 'utf8');
      console.log(`[ASYNC] Read from ${filePath}`);
      return data;
    } catch (err) {
      console.error(`[ASYNC] Read error: ${err.message}`);
      return null;
    }
  },

  async updateFile(filePath, newContent) {
    await this.writeToFile(filePath, newContent);
    console.log(`[ASYNC] Updated ${filePath}`);
  },

  async clearFile(filePath) {
    await this.writeToFile(filePath, '');
    console.log(`[ASYNC] Cleared ${filePath}`);
  },

  async removeNoise(filePath) {
    try {
      const content = await this.readFromFile(filePath);
      if (content !== null) {
        const cleaned = cleanText(content);
        await this.writeToFile(filePath, cleaned);
        console.log(`[ASYNC] Noise removed from ${filePath}`);
      }
    } catch (err) {
      console.error(`[ASYNC] Noise removal error: ${err.message}`);
    }
  },

  async copyFile(sourcePath, destPath) {
    try {
      await fsPromises.copyFile(sourcePath, destPath);
      console.log(`[ASYNC] Copied ${sourcePath} -> ${destPath}`);
    } catch (err) {
      console.error(`[ASYNC] Copy error: ${err.message}`);
    }
  },

  async createFolder(folderPath) {
    try {
      await fsPromises.mkdir(folderPath, { recursive: true });
      console.log(`[ASYNC] Created folder ${folderPath}`);
    } catch (err) {
      if (err.code !== 'EEXIST') {
        console.error(`[ASYNC] Mkdir error: ${err.message}`);
      }
    }
  },

  async deleteFolder(folderPath) {
    try {
      await fsPromises.rm(folderPath, { recursive: true, force: true });
      console.log(`[ASYNC] 🗑 Deleted folder ${folderPath}`);
    } catch (err) {
      console.error(`[ASYNC] RmDir error: ${err.message}`);
    }
  },

  async listFiles(dirPath = './') {
    try {
      const items = await fsPromises.readdir(dirPath, { withFileTypes: true });
      
      const tasks = items.map(async (item) => {
        const fullPath = path.join(dirPath, item.name);
        if (isSystemFile(fullPath)) return;

        if (item.isDirectory()) {
          await this.listFiles(fullPath);
        } else {
          console.log(`[ASYNC] ${fullPath}`);
        }
      });
      
      await Promise.all(tasks);
    } catch (err) {
      console.error(`[ASYNC] List error: ${err.message}`);
    }
  },

  async cleanProject(dirPath = './') {
    try {
      const items = await fsPromises.readdir(dirPath, { withFileTypes: true });
      
      const tasks = items.map(async (item) => {
        const fullPath = path.join(dirPath, item.name);
        if (isSystemFile(fullPath)) return;

        await fsPromises.rm(fullPath, { recursive: true, force: true });
        console.log(`[ASYNC] Deleted: ${fullPath}`);
      });
      
      await Promise.all(tasks);
    } catch (err) {
      console.error(`[ASYNC] Clean error: ${err.message}`);
    }
  }
};

async function runTests() {
  console.log('\n--- START SYNC TEST ---');
  fileSystemSync.createFolder('sync_data');
  fileSystemSync.writeToFile('sync_data/note.txt', 'SYNC TEST 999');
  fileSystemSync.removeNoise('sync_data/note.txt');
  fileSystemSync.listFiles('./sync_data');
  fileSystemSync.cleanProject('./sync_data'); 
  fileSystemSync.deleteFolder('sync_data');
  console.log('--- END SYNC TEST ---\n');

  console.log('--- START ASYNC TEST ---');
  await fileSystemAsync.createFolder('async_data');
  await fileSystemAsync.writeToFile('async_data/test.txt', 'HELLO World 12345');
  await fileSystemAsync.removeNoise('async_data/test.txt');
  await fileSystemAsync.copyFile('async_data/test.txt', 'async_data/copy.txt');
  await fileSystemAsync.listFiles('./async_data');
  await fileSystemAsync.cleanProject('./async_data');
  await fileSystemAsync.deleteFolder('async_data');
  console.log('--- END ASYNC TEST ---');
}

runTests();