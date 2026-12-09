
const { By, until } = require('selenium-webdriver');

class HomePage {

    constructor(driver) {
        this.driver = driver;

        // Header elements
        this.brandName = By.css('.navbar a.brand');
        this.homeLink = By.css('.navbar a.brand[href="home"]');

        // City selection elements
        this.departureCity = By.name('fromPort');
        this.destinationCity = By.name('toPort');
        this.findFlightsButton = By.css('input[type="submit"][value="Find Flights"]');
    }

    async verifyHeader() {
        await this.driver.wait(
            until.elementLocated(this.brandName),
            10000
        );

        return await this.driver.findElements(this.brandName);
    }

    async getBrandName() {
        const brand = await this.driver.findElement(this.brandName);
        return await brand.getText();
    }

    async getHomeLinkText() {
        const home = await this.driver.findElement(this.homeLink);
        return await home.getText();
    }

    // Select departure and destination cities
    async selectCities(departure, destination) {
        await this.driver.findElement(this.departureCity).sendKeys(departure);

        await this.driver.findElement(this.destinationCity).sendKeys(destination);
    }

    // Get selected city values
    async getSelectedCities() {
        const departure = await this.driver.findElement(this.departureCity);
        const destination = await this.driver.findElement(this.destinationCity);

        return {
            departure: await departure.getAttribute('value'),
            destination: await destination.getAttribute('value')
        };
    }

    // Click Find Flights
    async searchFlights() {
        await this.driver.findElement(this.findFlightsButton).click();
    }
}

module.exports = HomePage;
