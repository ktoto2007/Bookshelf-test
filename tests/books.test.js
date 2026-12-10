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
    await expect(booksPage.items).toHaveCount(0)
    await expect(booksPage.error).not.toBeVisible()
    await expect(booksPage.loading).not.toBeVisible()
})

test('Две книги → правильные данные в карточках', async ({page}) => {
    page.route('**/api/books', async (route) => {
        await route.fulfill({
            status: 200,
            contentType: 'application.json',
            json: [{ id: 1, title: 'Clean Code', author: 'Robert Martin', year: 2008 }, { id: 2, title: 'DDD', author: 'Eric Evans', year: 2003 }]
        })
    })
    const booksPage = new BooksPage(page)
    await booksPage.goto()
    await expect(booksPage.items).toHaveCount(2)
    await expect(booksPage.itemByTitle('Clean Code').getByTestId('book-meta')).toContainText('Robert Martin')
    await expect(booksPage.itemByTitle('Clean Code').getByTestId('book-meta')).toContainText('2008')
    await expect(booksPage.itemByTitle('DDD').getByTestId('book-link')).toHaveAttribute('href', '/book.html?id=2')
})
