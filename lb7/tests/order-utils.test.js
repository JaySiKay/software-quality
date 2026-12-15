import { describe, expect, test } from 'vitest';
import {
    calculateOrderTotal,
    calculateOrderWithDelivery
} from '../src/order-utils.js';

describe('Order utils', () => {
    test('calculates order total', () => {
        const result = calculateOrderTotal(100, 3);
        expect(result).toBe(300);
    });

    test('add shipping cost to order total', () => {
        const total = 300;
        const shippingCost = 100;
        const result = calculateOrderWithDelivery(total, shippingCost);
        expect(result).toBe(400);
    });
});