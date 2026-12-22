import fs from 'fs/promises';
import path from 'path';

const getAbsolutePath = (filePath) => path.resolve(process.cwd(), filePath);

//1
export async function writeToFile(filePath, data) {
  try {
    const absolutePath = getAbsolutePath(filePath);
    await fs.writeFile(absolutePath, data, 'utf-8');
    console.log(`Успешно записано в файл: ${filePath}`);
  } catch (error) {
    console.error(`Ошибка записи в ${filePath}:`, error.message);
  }
}

//2
export async function readFromFile(filePath) {
  try {
    const absolutePath = getAbsolutePath(filePath);
    const data = await fs.readFile(absolutePath, 'utf-8');
    console.log(`Чтение из ${filePath}:\n${data}`);
    return data;
  } catch (error) {
    console.error(`Ошибка чтения из ${filePath}:`, error.message);
  }
}

//3
export async function overwriteFile(filePath, newData) {
  try {
    const absolutePath = getAbsolutePath(filePath);
    await fs.writeFile(absolutePath, newData, 'utf-8');
    console.log(`Файл ${filePath} полностью перезаписан.`);
  } catch (error) {
    console.error(`Ошибка перезаписи ${filePath}:`, error.message);
  }
}

//4
export async function clearFile(filePath) {
  try {
    const absolutePath = getAbsolutePath(filePath);
    await fs.writeFile(absolutePath, '', 'utf-8');
    console.log(`Файл ${filePath} очищен.`);
  } catch (error) {
    console.error(`Ошибка очистки ${filePath}:`, error.message);
  }
}

//5
export async function cleanNoise(filePath) {
  try {
    const absolutePath = getAbsolutePath(filePath);
    let data = await fs.readFile(absolutePath, 'utf-8');
    
    data = data.replace(/\d/g, '').toLowerCase();
    
    await fs.writeFile(absolutePath, data, 'utf-8');
    console.log(`Шум из файла ${filePath} удален. Результат: ${data}`);
  } catch (error) {
    console.error(`Ошибка очистки шума в ${filePath}:`, error.message);
  }
}


//6
export async function copyFile(srcPath, destPath) {
  try {
    const absoluteSrc = getAbsolutePath(srcPath);
    const absoluteDest = getAbsolutePath(destPath);
    await fs.copyFile(absoluteSrc, absoluteDest);
    console.log(`Файл скопирован из ${srcPath} в ${destPath}`);
  } catch (error) {
    console.error(`Ошибка копирования:`, error.message);
  }
}

//7
export async function createDir(dirPath) {
  try {
    const absolutePath = getAbsolutePath(dirPath);
    await fs.mkdir(absolutePath, { recursive: true }); 
    console.log(`Папка создана: ${dirPath}`);
  } catch (error) {
    console.error(`Ошибка создания папки:`, error.message);
  }
}

//8
export async function removeDir(dirPath) {
  try {
    const absolutePath = getAbsolutePath(dirPath);
    await fs.rm(absolutePath, { recursive: true, force: true });
    console.log(`Папка удалена: ${dirPath}`);
  } catch (error) {
    console.error(`Ошибка удаления папки:`, error.message);
  }
}

const IGNORED_DIRS = ['node_modules', '.git'];
const IGNORED_FILES = ['.env', '.env.production', '.env.development', '.env.domain', 'package.json', 'package-lock.json', '.gitignore'];

//9
export async function getAllProjectFiles(dirPath = '.') {
  try {
    const absolutePath = getAbsolutePath(dirPath);
    const entries = await fs.readdir(absolutePath, { withFileTypes: true });
    const files = [];

    for (const entry of entries) {
      if (IGNORED_DIRS.includes(entry.name)) continue;
      
      const fullPath = path.join(absolutePath, entry.name);
      
      if (entry.isDirectory()) {
        const subFiles = await getAllProjectFiles(fullPath);
        files.push(...subFiles);
      } else {
        if (!IGNORED_FILES.includes(entry.name)) {
          files.push(fullPath);
        }
      }
    }
    console.log('Найденные файлы проекта:', files);
    return files;
  } catch (error) {
    console.error(`Ошибка обхода директории:`, error.message);
  }
}

//10
export async function cleanProject(dirPath = '.') {
  try {
    const absolutePath = getAbsolutePath(dirPath);
    const entries = await fs.readdir(absolutePath, { withFileTypes: true });

    for (const entry of entries) {
      if (IGNORED_DIRS.includes(entry.name)) continue;
      if (IGNORED_FILES.includes(entry.name)) continue;

      const fullPath = path.join(absolutePath, entry.name);
      
      if (entry.isDirectory()) {
        await fs.rm(fullPath, { recursive: true, force: true });
        console.log(`Удалена папка: ${entry.name}`);
      } else {
        await fs.unlink(fullPath);
        console.log(`Удален файл: ${entry.name}`);
      }
    }
    console.log('Проект очищен от лишних файлов.');
  } catch (error) {
    console.error(`Ошибка очистки проекта:`, error.message);
  }
}