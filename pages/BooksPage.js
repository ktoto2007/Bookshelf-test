const {test, expect} = require('@playwright/test')

class BooksPage {
    constructor(page) {
        this.page = page;
        this.list = page.getByTestId('books-list');
        this.items = page.getByTestId('book-item');
        this.loading = page.getByTestId('loading');
        this.error = page.getByTestId('error');
        this.empty = page.getByTestId('empty');
        this.addLink = page.getByTestId('add-book-link')
    }
    async goto() {
        await this.page.goto('/books.html')
    }
    itemByTitle(title) {
        this.items.filter({hasText: title})
    }
    async openBook(title) {
        this.itemByTitle(title).click()
    }
    async goToNewBook() {
        this.addLink.click()
    }
}

module.exports = {BooksPage}