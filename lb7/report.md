# Лабораторна робота №7
## Статичний аналіз коду та автоматизація перевірок якості за допомогою GitHub Actions

**Виконав: Скориніна Юлія Олександрівна**  
**Група: 6.1213-пі-2**  
**Дата: 15.12.2026**

## Середовище тестування
- Node.js: v24.13.1
- npm: 11.8.0
- ESLint: v10.17.0
- Vitest: v5.0.3
- Репозиторій: https://github.com/JaySiKay/software-quality
- Гілка: lb7

## Статичний аналіз
Файл: src/order-utils.js

| Правило | Проблема | Виправлення |
|---|---|---|
| no-unused-vars | 2:11 - змінна `temporaryDiscount` оголошена, але не використовується | Змінну видалено, оскільки згідно з Test Basis знижка не передбачена |
| no-unused-vars | 6:51 - параметр `shippingCost` оголошений, але не використовується | Параметр `shippingCost` використано у виразі `return total + shippingCost` |
| no-undef | 7:20 - змінна `deliveryCost` не визначена | Неоголошену змінну `deliveryCost` замінено на параметр `shippingCost` |

| Етап | Errors | Warnings |
|---|---|---|
| До виправлення | 3 | 0 |
| Після виправлення | 0 | 0 |

## Результати тестування
| Функція | Test Data | Expected | Actual | Result |
|---|---|---|---|---|
| calculateOrderTotal | 100, 3 | 300 | 300 | Passed |
| calculateOrderWithDelivery | 300, 100 | 400 | 400 | Passed |

## Continuous Integration
Workflow: Code Quality

| Етап | Expected | Actual | Workflow Run (URL) |
|---|---|---|---|
| Початковий запуск | Success | Success | https://github.com/JaySiKay/software-quality/actions/runs/49505042568 |
| Контрольоване порушення | Failure | Failure | https://github.com/JaySiKay/software-quality/actions/runs/49502974892 |
| Після виправлення | Success | Success | https://github.com/JaySiKay/software-quality/actions/runs/49501982230 |

## Аналіз невдалого запуску
- Step, що завершився невдало: Run ESLint
- Правило ESLint: no-unused-vars
- Причина порушення: у функції `calculateOrderTotal` додано `unusedValue`, якій присвоюється значення, але ніде не використовується. ESLint завершився з кодом 1.
- Чому наступний Step не виконався: за замовчуванням у GitHub Actions після невдалого кроку наступні кроки пропускаються. Локально npm run test:ci пройшов успішно, тобто функція працювала правильно, але порушувала правило статичного аналізу.
- Спосіб виправлення: змінну `unusedValue` видалено, локально перевірено, зміни зафіксовано і надіслано до гілки lb7. Новий запуск завершився зі статусом Success.

## Pull Request
Посилання: https://github.com/JaySiKay/software-quality/pull/10 
Результат Checks: Success - усі перевірки пройдено. Кроки Run ESLint та Run Unit and Component Integration Tests виконано успішно.

## Висновок
У ході лабораторної роботи було опановано основні прийоми статичного аналізу програмного коду за допомогою ESLint, навчились усувати порушення правил з урахуванням очікуваної поведінки програми, налаштовувати автоматизоване виконання перевірок за допомогою GitHub Actions та аналізувати їхні результати.