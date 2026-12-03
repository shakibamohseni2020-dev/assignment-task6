
import {
    formatBytes,
    formatAMPM,
    addHours,
    sanitizeEmail,
    validateEmail,
    castToNumber,
} from './index';

describe('Volunteam Utility Functions', () => {

    test('formats zero bytes correctly', () => {
        expect(formatBytes(0)).toBe('0 Bytes');
    });

    test('converts bytes to kilobytes', () => {
        expect(formatBytes(1024)).toBe('1 KB');
    });

    test('formats time correctly', () => {
        const date = new Date(2026, 11, 2, 14, 30);
        expect(formatAMPM(date)).toBe('2:30 pm');
    });

    test('adds hours to a date', () => {
        const date = new Date(2026, 11, 2, 10, 0);
        expect(addHours(date, 2).getHours()).toBe(12);
    });

    test('sanitizes email addresses', () => {
        expect(sanitizeEmail('  USER@EMAIL.COM  '))
            .toBe('user@email.com');
    });

    test('accepts a valid email address', () => {
        expect(validateEmail('user@email.com')).toBe(true);
    });

    test('rejects an invalid email address', () => {
        expect(validateEmail('invalid-email')).toBe(false);
    });

    test('rejects an empty email address', () => {
        expect(validateEmail('')).toBe(false);
    });

    test('converts a string into a number', () => {
        expect(castToNumber('123')).toBe(123);
    });

});
