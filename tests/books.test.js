const {test, expect} = require('@playwright/test')
const { BooksPage } = require('../pages/BooksPage')

test('Пустой список → заглушка', async ({page}) => {
    page.route('**/api/books', async (route) => {
        await route.fulfill({
            status: 200,
            contentType: 'application.json',
            json: []
        })
    })
    const booksPage = new BooksPage(page)
    await booksPage.goto()
    await expect(booksPage.empty).toBeVisible()
    await expect(booksPage.items).toHaveLength(0)
    await expect(booksPage.error).not.toBeVisible()
    await expect(booksPage.loading).not.toBeVisible()
})