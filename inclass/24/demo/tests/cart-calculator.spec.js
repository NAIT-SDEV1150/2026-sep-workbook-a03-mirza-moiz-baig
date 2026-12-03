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
/**
 * Automated tests are code that checks other code. A unit test checks one small unit in isolation, usually a function or module. Integration tests check whether multiple pieces work together. End-to-end tests check a user-like workflow through a running application. Manual exploratory testing still matters because humans notice confusing behavior that a scripted test may not describe.

Vitest test names should describe behavior, not implementation. Prefer test names like “throws for an invalid discount rate” over “calls applyDiscount.” Students should learn that a useful failure message points to a specific expectation.

The TDD loop is:

Red: write a failing test that describes the behavior you want.
Green: write the simplest code that makes the test pass.
Refactor: improve the code while keeping the tests passing.
Coverage reports show which lines, branches, and functions executed during the test run. High coverage can still miss important cases if the expectations are weak, so coverage is a prompt for better questions rather than a final grade for quality.
 */