import { BasePage } from './basePage.js';

export class CreateAdPage extends BasePage {
    constructor(page) {
        super(page);

        this.form = page.locator('[data-marker="create-ad-form"]');
        this.titleInput = page.locator('[data-marker="title-input"]');
        this.descriptionInput = page.locator('[data-marker="description-input"]');
        this.priceInput = page.locator('[data-marker="price-input"]');
        this.photoInput = page.locator('[data-marker="photo-input"]');
        this.quantityToggle = page.locator('[data-marker="quantity-toggle"]');
        this.quantityInput = page.locator('[data-marker="quantity-input"]');
        this.submitButton = page.locator('[data-marker="submit-button"]');

        this.photoPreview = page.locator('[data-marker^="new-photo-preview-"]');

        this.titleError = page.locator('[data-marker="title-error"]');
        this.descriptionError = page.locator('[data-marker="description-error"]');
        this.photoError = page.locator('[data-marker="photo-error"]');
        this.priceError = page.locator('[data-marker="price-error"]');
        this.quantityError = page.locator('[data-marker="quantity-error"]');
    }

    async openDirect() {
        await this.page.goto('/advertisements/create');
    }

    async open() {
        await this.openDirect();
        await this.form.waitFor();
    }

    async fill({ title, description, price, quantity, photoPath }) {
        if (title !== undefined) {
            await this.titleInput.fill(title);
        }

        if (description !== undefined) {
            await this.descriptionInput.fill(description);
        }

        if (price !== undefined) {
            await this.priceInput.fill(String(price));
        }

        if (photoPath) {
            await this.photoInput.setInputFiles(photoPath);
            await this.photoPreview.first().waitFor();
        }

        if (quantity !== undefined) {
            await this.quantityToggle.click();
            await this.quantityInput.fill(String(quantity));
        }
    }

    async submit() {
        await this.submitButton.click();
    }
}