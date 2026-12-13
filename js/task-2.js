"use strict";

// 1. Оголоси функцію з трьома параметрами у порядку з ТЗ.
// 2. У тілі функції додай price і deliveryFee.
// 3. Створи шаблонний рядок і підстав у нього country та повну вартість.
// 4. Поверни рядок оператором return.
// 5. Додай після функції три виклики console.log з ТЗ та звір отримані рядки.

function getShippingMessage(country, price, deliveryFee) {
  const totalPrice = `Shipping to ${country} will cost ${price + deliveryFee} credits`;
  return totalPrice;
}

console.log(getShippingMessage("Australia", 120, 50)); // "Shipping to Australia will cost 170 credits"
console.log(getShippingMessage("Germany", 80, 20)); // "Shipping to Germany will cost 100 credits"
console.log(getShippingMessage("Sweden", 100, 20)); // "Shipping to Sweden will cost 120 credits"
