// Function to check whether an email is valid
function validateEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

// Function to check password length
function validatePassword(password) {
    return password.length >= 6;
}

// Jest unit testing
describe('Unit Testing', () => {

    test('Valid email should return true', () => {
        expect(validateEmail('test@gmail.com')).toBe(true);
    });

    test('Invalid email should return false', () => {
        expect(validateEmail('testgmail.com')).toBe(false);
    });

    test('Password with 6 characters should return true', () => {
        expect(validatePassword('abc123')).toBe(true);
    });

    test('Password with less than 6 characters should return false', () => {
        expect(validatePassword('abc')).toBe(false);
    });

});