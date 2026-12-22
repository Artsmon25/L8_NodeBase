import os from 'os';

//а
export function getOsInfo() {
  console.log('Инфа об ОС');
  console.log('Платформа:', os.platform());
  console.log('Свободная память:', (os.freemem() / 1024 / 1024 / 1024).toFixed(2) + ' GB');
  console.log('Домашняя директория:', os.homedir());
  console.log('Имя хоста:', os.hostname());
  console.log('Сетевые интерфейсы:', Object.keys(os.networkInterfaces()));
}

//б
export function checkMemory() {
  const freeMemoryGB = os.freemem() / 1024 / 1024 / 1024;
  const isMoreThan4GB = freeMemoryGB > 4;
  
  console.log(`Свободная память: ${freeMemoryGB.toFixed(2)} GB`);
  console.log(`Памяти больше 4 GB: ${isMoreThan4GB}`);
  
  return isMoreThan4GB;
}

//с
export function secureOsInfo() {
  const mode = process.env.MODE;
  
  if (mode === 'admin') {
    getOsInfo();
  } else {
    console.log('Недостаточно прав');
  }
}