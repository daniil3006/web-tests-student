import { BasePage } from './basePage.js';

export class MainPage extends BasePage {
    constructor(page) {
        super(page);

        this.loginButton = page.locator('[data-marker="login-button-desktop"]');
        this.userMenuButton = page.locator('[data-marker="user-menu-button"]');
        this.profileLink = page.locator('[data-marker="profile-link"]');
        this.myAdsDropdownLink = page.locator('[data-marker="my-ads-dropdown-link"]');
        this.searchInput = page.locator('[data-marker="search-input"]');
        this.advertisementCards = page.locator('[data-marker="advertisement-card"]');
    }

    async openLogin() {
        await this.loginButton.click();
    }

    async openProfile() {
        await this.userMenuButton.click();
        await this.profileLink.click();
    }

    async openMyAdvertisements() {
        await this.userMenuButton.click();
        await this.myAdsDropdownLink.click();
        await this.page.waitForURL('**/my/advertisements');
    }

    async search(query) {
        await this.searchInput.fill(query);
    }

    cardByTitle(title) {
        return this.advertisementCards.filter({
            has: this.page.getByRole('heading', {
                level: 3,
                name: title,
                exact: true,
            }),
        });
    }

    cardTitle(card) {
        return card.locator('[data-marker="ad-card-title"]');
    }

    cardLink(card) {
        return card.locator('a[href^="/advertisements/"]');
    }

    favoriteButton(card) {
        return card.locator('[data-marker="favorite-button"]');
    }

    async toggleFavorite(card) {
        await this.favoriteButton(card).click();
    }

    async openCard(card) {
        await this.cardLink(card).click();
    }
}