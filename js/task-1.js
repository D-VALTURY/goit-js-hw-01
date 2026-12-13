"use strict";

// 1 Оголоси функцію з двома параметрами у порядку з ТЗ.
// 2 У тілі функції помнож quantity на pricePerDroid і збережи результат.
// 3 Створи повідомлення шаблонним рядком, підставивши quantity і загальну вартість.
// 4 Поверни рядок оператором return.
// 5 Додай після функції три виклики console.log з ТЗ і звір текст у консолі.
// 6 Додатково перевір функцію з іншими валідними числами.

function makeTransaction(quantity, pricePerDroid) {
  const totalPrice = quantity * pricePerDroid;
  const message = `You ordered ${quantity} droids worth ${totalPrice} credits!`;
  return message;
}

console.log(makeTransaction(5, 3000)); // "You ordered 5 droids worth 15000 credits!"
console.log(makeTransaction(3, 1000)); // "You ordered 3 droids worth 3000 credits!"
console.log(makeTransaction(10, 500)); // "You ordered 10 droids worth 5000 credits!"
