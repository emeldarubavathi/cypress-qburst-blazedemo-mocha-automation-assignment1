
const { By, until } = require('selenium-webdriver');

class PurchasePage {
    constructor(driver) {
        this.driver = driver;

        this.name = By.name('inputName');
        this.address = By.name('address');
        this.city = By.name('city');
        this.state = By.name('state');
        this.zipCode = By.name('zipCode');
        this.cardType = By.name('cardType');
        this.creditCardNumber = By.name('creditCardNumber');
        this.month = By.name('creditCardMonth');
        this.year = By.name('creditCardYear');
        this.nameOnCard = By.name('nameOnCard');
        this.rememberMe = By.name('rememberMe');
    }

    async verifyPurchaseForm() {
        const fields = [
            this.name,
            this.address,
            this.city,
            this.state,
            this.zipCode,
            this.cardType,
            this.creditCardNumber,
            this.month,
            this.year,
            this.nameOnCard,
            this.rememberMe
        ];

        for (const field of fields) {
            const element = await this.driver.findElement(field);
            await this.driver.wait(
                until.elementIsVisible(element),
                5000
            );
        }

        return fields.length;
    }

    async fillPassengerDetails(passenger) {

        await this.driver.findElement(this.name).sendKeys(passenger.name);
        await this.driver.findElement(this.address).sendKeys(passenger.address);
        await this.driver.findElement(this.city).sendKeys(passenger.city);
        await this.driver.findElement(this.state).sendKeys(passenger.state);
        await this.driver.findElement(this.zipCode).sendKeys(passenger.zipCode);

        // Select card type
        await this.driver.findElement(this.cardType).sendKeys(passenger.cardType);

        await this.driver.findElement(this.creditCardNumber)
            .sendKeys(passenger.creditCardNumber);

        await this.driver.findElement(this.month).clear();
        await this.driver.findElement(this.month).sendKeys(passenger.month);

        await this.driver.findElement(this.year).clear();
        await this.driver.findElement(this.year).sendKeys(passenger.year);

        await this.driver.findElement(this.nameOnCard)
            .sendKeys(passenger.nameOnCard);

        // Select Remember Me checkbox
        const checkbox = await this.driver.findElement(this.rememberMe);

        if (passenger.rememberMe.toLowerCase() === 'true') {
            if (!(await checkbox.isSelected())) {
                await checkbox.click();
            }
        }
    }

    async getPassengerFormValues() {

        const checkbox = await this.driver.findElement(this.rememberMe);

        return {
            name: await this.driver.findElement(this.name).getAttribute('value'),
            address: await this.driver.findElement(this.address).getAttribute('value'),
            city: await this.driver.findElement(this.city).getAttribute('value'),
            state: await this.driver.findElement(this.state).getAttribute('value'),
            zipCode: await this.driver.findElement(this.zipCode).getAttribute('value'),
            cardType: await this.driver.findElement(this.cardType).getAttribute('value'),
            creditCardNumber: await this.driver.findElement(this.creditCardNumber).getAttribute('value'),
            month: await this.driver.findElement(this.month).getAttribute('value'),
            year: await this.driver.findElement(this.year).getAttribute('value'),
            nameOnCard: await this.driver.findElement(this.nameOnCard).getAttribute('value'),
            rememberMe: await checkbox.isSelected()
        };
    }

    async clickPurchaseFlight() {
        const purchaseButton = By.css(
            'input[type="submit"][value="Purchase Flight"]'
        );

        await this.driver.findElement(purchaseButton).click();
    }

}

module.exports = PurchasePage;
