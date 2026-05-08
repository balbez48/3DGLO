/*
6) В отдельной папке создать html и js
  Вывести текущий день и время на страницу в таком формате

Добрый день (утро, вечер, ночь в зависимости от времени суток)
Сегодня: Понедельник
Текущее время: 12:05:15 PM
До нового года осталось 175 дней
*/

let curDate = new Date();
let newYear = new Date('1 january 2027')

let day = curDate.getDay();
const arrDays = ['Понедельник', 'Вторник', 'Среда', 'Четверг', 'Пятница', 'Суббота', 'Воскресенье']

let timestamp = curDate.toLocaleTimeString('en');

let diff = newYear.getTime() - curDate.getTime();
let dayBeforeNewYear = Math.floor(diff / 1000 / 60 / 60 / 24);

console.log(`Сегодня: ${arrDays[day - 1]}`);
console.log(`Текущее время: ${timestamp}`);
console.log(`До нового года осталось ${dayBeforeNewYear} дней`);
