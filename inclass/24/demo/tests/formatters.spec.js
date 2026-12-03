import { describe, expect, it } from 'vitest';
import { formatCurrency, pluralizeItem } from '../src/formatter';

describe('formatters', () => {
    it.each([
        { amount: 12.5, expected: '$12.50' },
        { amount: 42, expected: '$42.00' }
    ])
    ('format money for English readers', ({amount, expected}) => {
        // Act(Execute the functionality being tested)
        const result = formatCurrency(amount);
        // Assert(Verify the result is correct)
        expect(result).toBe(expected);
    })
    it('uses the singular word item for a count of 1',() => {
        // Arrange
        const count = 1;
        // Act
        const label = pluralizeItem(count);
        // Assert
        expect(label).toBe('1 item');
    })
    it('uses the plural word items for any other count', () => {
        // arrange
        const counts = [0, 2, 10];
        // act
        const labels = counts.map(pluralizeItem); 
        // assert
        expect(labels).toEqual(['0 items', '2 items', '10 items']);
    })
})// groups the related tests together
// use either test/it, both define the test logic