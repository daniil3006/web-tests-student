export const BASE_URL =
    process.env.BASE_URL || 'https://testboard.avito.com';

export function loadCredentials() {
    const email = process.env.E2E_USER_EMAIL;
    const password = process.env.E2E_USER_PASSWORD;

    if (!email || !password) {
        throw new Error('необходимо указать логин и пароль');
    }

    return {
        email,
        password,
    };
}
