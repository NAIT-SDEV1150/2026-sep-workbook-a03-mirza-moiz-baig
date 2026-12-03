import { describe, expect, it } from 'vitest';
import { calculateCartTotal } from '../src/cart-calculator';

describe('cart calculations', () => {
  it('calculates a line total', () => {
    // Arrange
    const given = [{ price: 5 , quantity: 3}];
    // Act
    const actual = calculateCartTotal(given);
    // Assert
    expect(actual).toBe(15);
  });

  it('calculates a total from several items', () => {
    // Arrange
    const given = [{ price: 7.5, quantity: 2 },
                   {price: 1.25, quantity: 4}]
    // Act
    const actual = calculateCartTotal(given);
    // Assert
    expect(actual).toBe(20);
  });

  it('applies a percentage discount', () => {
    // Arrange
    const given = [{ price: 7.5, quantity: 2 },
                   {price: 1.25, quantity: 4}]   
    const givenDiscount = 0.10; 
    // Act
    const actual = calculateCartTotal(given, givenDiscount);
    // Assert
    expect(actual).toBe(18);
  });

  it.each([1.01, -0.01])
  ('throws a useful error for an invalid discount rate', (givenDiscount) => {
    // Arrange
    const givenCart = [{ price: 7.5, quantity: 2 },
                {price: 1.25, quantity: 4}]  
    // Act
    const action = () => calculateCartTotal(givenCart, givenDiscount);
    // Assert
    expect(action).toThrow(RangeError);
    expect(action).toThrow('between 0 and 1');
  });
});