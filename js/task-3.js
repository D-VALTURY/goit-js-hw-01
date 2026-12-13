"use strict";

// 1. Оголоси функцію з трьома параметрами у порядку з ТЗ.
// 2. Обчисли загальну ширину за формулою content + padding * 2 + border * 2.
// 3. Поверни результат оператором return.
// 4. Додай після функції три виклики console.log з ТЗ.
// 5. Перевір не лише значення, а й тип результату: функція має повертати число.
// 6. Перевір випадки з дробовими значеннями та з нулями.

function getElementWidth(content, padding, border) {
  const fullWidth = content + padding * 2 + border * 2;
  return fullWidth;
}

console.log(getElementWidth(50, 8, 4)); // 74
console.log(getElementWidth(60, 12, 8.5)); // 101
console.log(getElementWidth(200, 0, 0)); // 200
