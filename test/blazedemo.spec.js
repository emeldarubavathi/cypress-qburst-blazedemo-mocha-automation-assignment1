
const { Builder } = require('selenium-webdriver');
const chrome = require('selenium-webdriver/chrome');
const { expect } = require('chai');
const HomePage = require('./pages/HomePage');
const cities = require('./fixtures/cities.json');
const FlightsPage = require('./pages/FlightsPage');
const PurchasePage = require('./pages/PurchasePage');
const csvReader = require('./utils/csvReader');

describe('BlazeDemo Browser Test', function () {

    let driver;
    let homePage;
    let flightsPage;
    let purchasePage;

    this.timeout(60000);

    before(async function () {

        const chromeOptions = new chrome.Options();

        chromeOptions.setChromeBinaryPath('/opt/google/chrome/chrome');

        chromeOptions.addArguments(
            '--headless=new',
            '--no-sandbox',
            '--disable-dev-shm-usage',
            '--disable-gpu',
            '--disable-extensions',
            '--user-data-dir=/tmp/blazedemo-selenium-profile'
        );

        const service = new chrome.ServiceBuilder(
            '/home/emeldarubavathis/.cache/selenium/chromedriver/linux64/158.0.8127.107/chromedriver'
        );

        driver = await new Builder()
            .forBrowser('chrome')
            .setChromeOptions(chromeOptions)
            .setChromeService(service)
            .build();

        // IMPORTANT: Initialize after browser creation
        homePage = new HomePage(driver);
        flightsPage = new FlightsPage(driver);
purchasePage = new PurchasePage(driver);


        await driver.get('https://blazedemo.com/');
    });

    after(async function () {
        if (driver) {
            await driver.quit();
        }
    });

    it('Should open BlazeDemo website successfully', async function () {

        const title = await driver.getTitle();

        console.log('Website Title:', title);

        expect(title.trim()).to.include('BlazeDemo');
    });

    it('Should verify website header links', async function () {

        const links = await homePage.verifyHeader();

        expect(links.length).to.equal(2);

        const brandName = await homePage.getBrandName();
        expect(brandName).to.equal('Travel The World');

        const homeText = await homePage.getHomeLinkText();
        expect(homeText).to.equal('home');

        console.log('Brand Name:', brandName);
        console.log('Home Link:', homeText);
    });
    it('Should select Portland and New York cities', async function () {

    await homePage.selectCities(
        cities.departureCity,
        cities.destinationCity
    );

    const selected = await homePage.getSelectedCities();

    expect(selected.departure).to.equal('Portland');
    expect(selected.destination).to.equal('New York');

    console.log('Departure:', selected.departure);
    console.log('Destination:', selected.destination);
});
it('Should verify flight selection', async function () {

    await homePage.selectCities('Portland', 'New York');
    await homePage.searchFlights();

    const pageHeading = await flightsPage.verifyFlightResults();

    expect(pageHeading).to.include('Flights from Portland to New York');

    await flightsPage.chooseFirstFlight();

    const currentUrl = await driver.getCurrentUrl();

    console.log('Purchase Page URL:', currentUrl);

expect(currentUrl).to.match(/(reserve|purchase)\.php/);
});

it('Should verify all purchase form fields', async function () {

    const fieldCount = await purchasePage.verifyPurchaseForm();

    console.log('Total purchase form fields:', fieldCount);

    expect(fieldCount).to.equal(11);

});

it('Should fill purchase form using CSV passenger data', async function () {

    const passenger = csvReader.readPassenger();

    await purchasePage.fillPassengerDetails(passenger);

    const actual = await purchasePage.getPassengerFormValues();

    expect(actual.name).to.equal(passenger.name);
    expect(actual.address).to.equal(passenger.address);
    expect(actual.city).to.equal(passenger.city);
    expect(actual.state).to.equal(passenger.state);
    expect(actual.zipCode).to.equal(passenger.zipCode);

    expect(actual.cardType.toLowerCase())
        .to.equal(passenger.cardType.toLowerCase());

    expect(actual.creditCardNumber)
        .to.equal(passenger.creditCardNumber);

    expect(actual.month).to.equal(passenger.month);
    expect(actual.year).to.equal(passenger.year);
    expect(actual.nameOnCard).to.equal(passenger.nameOnCard);

    expect(actual.rememberMe)
        .to.equal(passenger.rememberMe.toLowerCase() === 'true');

    console.log('Passenger details successfully entered from CSV.');
});

it('Should submit purchase form and verify confirmation', async function () {

    await purchasePage.clickPurchaseFlight();

    await driver.wait(
        async function () {
            const url = await driver.getCurrentUrl();
            return url.includes('confirmation');
        },
        10000
    );

    const heading = await driver.findElement(
        { css: 'h1' }
    ).getText();

    console.log('Confirmation Heading:', heading);

    expect(heading.toLowerCase()).to.include('thank you');

});


});
