import { test, expect } from '../../fixtures/advertisements.fixture.js';
import { MainPage } from '../../pages/mainPage.js';
import { FavoritesPage } from '../../pages/favoritesPage.js';

function advertisementFields(title) {
    return {
        title,
        description: `Описание ${title}`,
        price: 500,
        quantity: 1,
    };
}

test('Пустое избранное', async ({ page }) => {
    const favoritesPage = new FavoritesPage(page);

    await favoritesPage.open();
    await expect(favoritesPage.heading).toHaveText('Избранное');
    await expect(favoritesPage.emptyMessage).toBeVisible();
    await expect(favoritesPage.cards).toHaveCount(0);
});

test('Добавление в избранное', async ({ page, ownedAds }) => {
    const created = await ownedAds.create(
        advertisementFields(`Fav ${Date.now()}`)
    );

    const mainPage = new MainPage(page);
    const favoritesPage = new FavoritesPage(page);

    await mainPage.open();
    await mainPage.search(created.title);

    const catalogCard = mainPage.cardByTitle(created.title);
    await expect(catalogCard).toHaveCount(1);
    await mainPage.favoriteButton(catalogCard).click();
    await expect(mainPage.favoriteButton(catalogCard))
        .toHaveAttribute('data-favorited', 'true');
    await favoritesPage.open();

    const favoriteCard = favoritesPage.cardByTitle(created.title);

    await expect(favoriteCard).toHaveCount(1);
    await expect(favoritesPage.cardTitle(favoriteCard))
        .toHaveText(created.title);
    await expect(favoritesPage.cardLink(favoriteCard))
        .toHaveAttribute('href', `/advertisements/${created.id}`);
    await expect(favoritesPage.favoriteButton(favoriteCard))
        .toHaveAttribute('data-favorited', 'true');
});

test('Избранное сохраняется после обновления', async ({ page, ownedAds }) => {
    const created = await ownedAds.create(
        advertisementFields(`Keep ${Date.now()}`)
    );

    const mainPage = new MainPage(page);
    const favoritesPage = new FavoritesPage(page);

    await mainPage.open();
    await mainPage.search(created.title);
    const catalogCard = mainPage.cardByTitle(created.title);

    await expect(catalogCard).toHaveCount(1);
    await mainPage.favoriteButton(catalogCard).click();
    await expect(mainPage.favoriteButton(catalogCard))
        .toHaveAttribute('data-favorited', 'true');

    await favoritesPage.open();
    await page.reload();

    const favoriteCard = favoritesPage.cardByTitle(created.title);

    await expect(favoriteCard).toHaveCount(1);
    await expect(favoritesPage.cardTitle(favoriteCard))
        .toHaveText(created.title);
    await expect(favoritesPage.cardLink(favoriteCard))
        .toHaveAttribute('href', `/advertisements/${created.id}`);
    await expect(favoritesPage.favoriteButton(favoriteCard))
        .toHaveAttribute('data-favorited', 'true');
});

test('Удаление из избранного', async ({ page, ownedAds }) => {
    const created = await ownedAds.create(
        advertisementFields(`Gone ${Date.now()}`)
    );

    const mainPage = new MainPage(page);
    const favoritesPage = new FavoritesPage(page);

    await mainPage.open();
    await mainPage.search(created.title);

    const catalogCard = mainPage.cardByTitle(created.title);

    await expect(catalogCard).toHaveCount(1);
    await mainPage.favoriteButton(catalogCard).click();
    await expect(mainPage.favoriteButton(catalogCard))
        .toHaveAttribute('data-favorited', 'true');
    await favoritesPage.open();

    const favoriteCard = favoritesPage.cardByTitle(created.title);

    await expect(favoriteCard).toHaveCount(1);
    await favoritesPage.favoriteButton(favoriteCard).click();

    await expect(favoritesPage.cards).toHaveCount(0);
    await expect(favoritesPage.emptyMessage).toBeVisible();
    await mainPage.open();
    await mainPage.search(created.title);

    const cardAfterRemoval = mainPage.cardByTitle(created.title);

    await expect(cardAfterRemoval).toHaveCount(1);
    await expect(mainPage.favoriteButton(cardAfterRemoval))
        .toHaveAttribute('data-favorited', 'false');
});

test('Поиск без результатов в избранном', async ({ page, ownedAds }) => {
    const stamp = Date.now();
    const first = await ownedAds.create(
        advertisementFields(`One ${stamp}`)
    );
    const second = await ownedAds.create(
        advertisementFields(`Two ${stamp}`)
    );
    const mainPage = new MainPage(page);
    const favoritesPage = new FavoritesPage(page);

    await mainPage.open();

    for (const created of [first, second]) {
        await mainPage.search(created.title);
        const catalogCard = mainPage.cardByTitle(created.title);
        await expect(catalogCard).toHaveCount(1);

        await mainPage.favoriteButton(catalogCard).click();
        await expect(mainPage.favoriteButton(catalogCard))
            .toHaveAttribute('data-favorited', 'true');
    }

    await favoritesPage.open();
    await favoritesPage.search('zzznomatch');

    await expect(favoritesPage.cards).toHaveCount(0);
    await expect(favoritesPage.emptyMessage).toBeVisible();

    await favoritesPage.clearSearch();

    for (const created of [first, second]) {
        const favoriteCard = favoritesPage.cardByTitle(created.title);

        await expect(favoriteCard).toHaveCount(1);
        await expect(favoritesPage.cardTitle(favoriteCard))
            .toHaveText(created.title);

        await expect(favoritesPage.favoriteButton(favoriteCard))
            .toHaveAttribute('data-favorited', 'true');
    }
});
