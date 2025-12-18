import fs from 'fs';

export function createFolder(folderPath) {
  if (!fs.existsSync(folderPath)) {
    fs.mkdirSync(folderPath, { recursive: true });
    console.log(`Папка создана: ${folderPath}`);
  }
}

export function writeToFile(filePath, content) {
  const data = Array.isArray(content) ? content.join('\n') : String(content);
  fs.writeFileSync(filePath, data);
  console.log(`Файл записан: ${filePath}`);
}

export function removeFolder(folderPath) {
  if (fs.existsSync(folderPath)) {
    fs.rmSync(folderPath, { recursive: true, force: true });
    console.log(`Папка удалена: ${folderPath}`);
  }
}
