import { fetchData } from './modules/dataLoader.js';
import { sortStrings } from './modules/stringSorter.js';
import { createDir, writeToFile } from './modules/fsModule.js';

async function main() {
  console.log('use.js\n');

  const usersState = await fetchData('https://jsonplaceholder.typicode.com/users');
  
  if (usersState.error) {
    console.error('Ошибка загрузки:', usersState.error);
    return;
  }
  
  console.log(`Загружено ${usersState.data.length} пользователей\n`);

  console.log('Сортируем пользователей по именам...');
  const sortedUsers = sortStrings(usersState.data.map(user => user.name));
  console.log('Отсортированные имена:', sortedUsers);
  console.log('');

  console.log('Создаём папку users...');
  await createDir('users');
  console.log('Папка users создана\n');

  console.log('Записываем имена в users/names.txt');
  const namesContent = sortedUsers.join('\n');
  await writeToFile('users/names.txt', namesContent);
  console.log('Имена записаны\n');

  console.log('Записываем email в users/emails.txt');
  const emails = usersState.data.map(user => user.email);
  const emailsContent = emails.join('\n');
  await writeToFile('users/emails.txt', emailsContent);
  console.log('Email записаны\n');
}
main();