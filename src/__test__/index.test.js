import { extractSpecialAttacks } from "../index.js";

describe('extractSpecialAttacks', () => {
  test('возвращает правильный массив для полного набора данных', () => {
    const character = {
      special: [
        {
      id: 8,
      name: "Двойной выстрел",
      icon: "http://...",
      description: "Двойной выстрел наносит двойной урон",
    }
      ]
    };
    expect(extractSpecialAttacks(character)).toEqual([
      {
      id: 8,
      name: "Двойной выстрел",
      icon: "http://...",
      description: "Двойной выстрел наносит двойной урон",
    }
    ]);
  });

  test('если description отсутствует, возвращает "Описание недоступно"', () => {
    const character = {
      special: [
        {
        id: 9,
        name: 'Нокаутирующий удар',
        icon: 'http://...'
      }
      ]
    };
    expect(extractSpecialAttacks(character)).toEqual([
      {
      id: 9,
      name: 'Нокаутирующий удар',
      icon: 'http://...',
      description: 'Описание недоступно'
    }
    ]);
  });

  test('если special пустой массив, возвращает пустой массив', () => {
    const character = {
      special: []
    };
    expect(extractSpecialAttacks(character)).toEqual([]);
  });

  test('если special отсутствует, выбрасывает ошибку или возвращает пустой массив', () => {
    const character = {};
    // Можно проверить, что функция выбрасывает ошибку
    expect(() => extractSpecialAttacks(character)).toThrow();
  });
});