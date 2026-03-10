import { formatDate, generateId, validateEmail, sortBy, groupBy } from '../src/utils';

describe('Utility Functions', () => {
  test('formatDate formats date correctly in DD-MM-YYYY format', () => {
    const date = new Date(2024, 2, 15); // March 15, 2024
    const formatted = formatDate(date);

    expect(formatted).toBe('15-03-2024');
  });

  test('formatDate pads single digit days and months', () => {
    const date = new Date(2024, 0, 5); // January 5, 2024
    const formatted = formatDate(date);

    expect(formatted).toBe('05-01-2024');
  });

  test('generateId creates a unique ID string', () => {
    const id1 = generateId();
    const id2 = generateId();

    expect(id1).toBeDefined();
    expect(typeof id1).toBe('string');
    expect(id1.length).toBeGreaterThan(0);
    expect(id1).not.toBe(id2);
  });

  test('validateEmail correctly identifies valid emails', () => {
    expect(validateEmail('test@example.com')).toBe(true);
    expect(validateEmail('john.doe@company.co.uk')).toBe(true);
    expect(validateEmail('user+tag@domain.org')).toBe(true);
  });

  test('validateEmail rejects invalid emails', () => {
    expect(validateEmail('invalid.email')).toBe(false);
    expect(validateEmail('@example.com')).toBe(false);
    expect(validateEmail('user@')).toBe(false);
    expect(validateEmail('user @example.com')).toBe(false);
  });

  test('sortBy sorts items in ascending order by default', () => {
    const items = [
      { name: 'Charlie', age: 30 },
      { name: 'Alice', age: 25 },
      { name: 'Bob', age: 28 }
    ];

    const sorted = sortBy(items, 'age', 'asc');
    expect(sorted[0].name).toBe('Alice');
    expect(sorted[1].name).toBe('Bob');
    expect(sorted[2].name).toBe('Charlie');
  });

  test('sortBy sorts items in descending order when direction is desc', () => {
    const items = [
      { name: 'Charlie', score: 85 },
      { name: 'Alice', score: 95 },
      { name: 'Bob', score: 80 }
    ];

    const sorted = sortBy(items, 'score', 'desc');
    expect(sorted[0].name).toBe('Alice');
    expect(sorted[1].name).toBe('Charlie');
    expect(sorted[2].name).toBe('Bob');
  });

  test('groupBy groups items by a key', () => {
    const items = [
      { name: 'Apple', category: 'fruit' },
      { name: 'Carrot', category: 'vegetable' },
      { name: 'Banana', category: 'fruit' },
      { name: 'Spinach', category: 'vegetable' }
    ];

    const grouped = groupBy(items, 'category');
    expect(grouped['fruit']).toHaveLength(2);
    expect(grouped['vegetable']).toHaveLength(2);
    expect(grouped['fruit'][0].name).toBe('Apple');
  });
});
