import 'dotenv/config';
import bcrypt from 'bcrypt';

import { getOsInfo, checkMemory, secureOsInfo } from './os/index.js';
import { sortStrings } from './modules/stringSorter.js';
import { fetchData } from './modules/dataLoader.js';

import {
  writeToFile, readFromFile, overwriteFile, clearFile, cleanNoise,
  copyFile, createDir, removeDir, getAllProjectFiles, cleanProject
} from './modules/fsModule.js';

console.log(`Текущий режим работы приложения: ${process.env.MODE}`);

console.log('Инфа');
console.log(`Имя:${process.env.FIRST_NAME}`);
console.log(`Фамилия:${process.env.LAST_NAME}`);
console.log(`Группа:${process.env.GROUP}`);
console.log(`Номер в списке: ${process.env.LIST_NUMBER}`);

console.log('\nМодуль OS\n');
getOsInfo();
console.log('\n--------------------------------------------');
checkMemory();
console.log('\n--------------------------------------------');
secureOsInfo();

console.log('\nФайловая система\n');
await readFromFile('test.txt');
await overwriteFile('test.txt', 'Новый ТЕКСТ 789!');
await readFromFile('test.txt');
await cleanNoise('test.txt');
await readFromFile('test.txt');
await clearFile('test.txt');

await createDir('test_folder');
await writeToFile('test_folder/test.txt', 'Текст для копирования');
await copyFile('test_folder/test.txt', 'test_folder/copy.txt');
await getAllProjectFiles();
await removeDir('test_folder');
// await cleanProject(); 


async function testBcrypt() {
  console.log('\nBcrypt\n');
  
  const passwords = Array.from({ length: 13 }, (_, i) => `mySecretPassword${i + 1}`);
  const saltRounds = 10;
  const times = [];

  const hashingPromises = passwords.map(async (pass, index) => {
    const startTime = Date.now();
    
    await bcrypt.hash(pass, saltRounds);
    
    const endTime = Date.now();
    const timeTaken = endTime - startTime;
    times.push(timeTaken);
    console.log(`Пароль ${index + 1} зашифрован за ${timeTaken} мс`);
  });

  await Promise.all(hashingPromises);

  console.log(`Среднее время шифрования: ${Math.round(times.reduce((a, b) => a + b, 0) / times.length)} мс.`);
}

await testBcrypt();

console.log('\nКастомные модули\n');

const messyArray = ['Банан ', ' яблоко', 'Апельсин', ' киви '];
console.log('До сортировки:', messyArray);
console.log('После сортировки:', sortStrings(messyArray));

const usersState = await fetchData('https://jsonplaceholder.typicode.com/users');
console.log('Статус загрузки:', usersState.isLoading); 
console.log('Количество юзеров:', usersState.data.length); 
console.log('Ошибка:', usersState.error); 

await createDir('test_modules_dir');
console.log('\nПапка test_modules_dir создана через fsModule!');