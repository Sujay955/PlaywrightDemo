class BasePage{
    constructor(page)
    {
        this.page = page;
    }
    async navigateTo(url)
    {
        await this.page.goto(url);
    }

    async click(locator)
    {
        await this.page.click(locator);
    }

    async type(locator, text)
    {
        await this.page.type(locator, text);
    }

    async getText(locator)
    {
        return await this.page.textContent(locator);
    }

    async getAllTexts(locator)
    {
        const elements = await this.page.$$(locator);
        const texts = [];
        for (const element of elements) {
            const text = await element.textContent();
            texts.push(text);
        }
        return texts;
    }

    async waitForElement(locator)
    {
        await this.page.waitForSelector(locator);
    }

}

module.exports = {BasePage};