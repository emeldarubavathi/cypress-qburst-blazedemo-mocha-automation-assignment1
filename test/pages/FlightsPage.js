const { By, until } = require('selenium-webdriver');

class FlightsPage {

    constructor(driver) {
        this.driver = driver;

        this.pageTitle = By.css('h3');
        this.chooseFlightButtons = By.css('input[type="submit"]');
    }

    async verifyFlightResults() {
        await this.driver.wait(
            until.elementLocated(this.pageTitle),
            10000
        );

        return await this.driver.findElement(this.pageTitle).getText();
    }

    async chooseFirstFlight() {
        const buttons = await this.driver.findElements(
            this.chooseFlightButtons
        );

        if (buttons.length === 0) {
            throw new Error('No flight selection buttons found');
        }

        await buttons[0].click();
    }
}

module.exports = FlightsPage;