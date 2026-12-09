# BlazeDemo Website Automation – Mocha Framework

## Project Overview

This project automates the BlazeDemo flight booking website using Selenium WebDriver, Mocha, Chai and JavaScript.

The automation validates the website navigation, flight search, flight selection, passenger details entry and purchase confirmation.

**Application URL:** https://blazedemo.com/

## Technology Stack

- JavaScript
- Node.js
- Selenium WebDriver
- Mocha Test Framework
- Chai Assertion Library
- Chrome Browser
- JSON Test Data
- CSV Test Data
- Visual Studio Code

## Project Structure

```text
blazedemo-mocha-automation-assignment1/
│
├── test/
│   ├── pages/
│   │   ├── HomePage.js
│   │   ├── FlightsPage.js
│   │   └── PurchasePage.js
│   │
│   ├── fixtures/
│   │   └── cities.json
│   │
│   ├── data/
│   │   └── passenger.csv
│   │
│   ├── utils/
│   │   └── csvReader.js
│   │
│   └── blazedemo.spec.js
│
├── checkData.js
├── package.json
├── package-lock.json
├── .gitignore
└── README.md
```

## Automation Test Coverage

The project covers the following scenarios:

1. Verify BlazeDemo website launch and page title.
2. Verify website header and navigation links.
3. Select departure city – Portland.
4. Select destination city – New York.
5. Verify flight search results.
6. Select a flight and navigate to the reservation page.
7. Verify all 11 passenger purchase form fields.
8. Read passenger details from a CSV file.
9. Populate and validate passenger information.
10. Submit the purchase form.
11. Verify the purchase confirmation message.

## Test Data Management

**JSON Fixture**

The departure and destination city details are maintained in:

`test/fixtures/cities.json`

**CSV Test Data**

Passenger details are maintained in:

`test/data/passenger.csv`

The CSV reader utility reads passenger information and supplies it to the purchase form automation.

## Installation and Setup

### Prerequisites

- Node.js
- npm
- Google Chrome
- Compatible ChromeDriver
- Visual Studio Code

### Install Dependencies

```bash
npm install
```

Ensure that the Chrome and ChromeDriver paths configured in the test file match your local environment.

## Execute Automation Tests

Run the complete test suite using:

```bash
npx mocha test/blazedemo.spec.js --timeout 60000
```

## Test Execution Results

**Latest successful execution:**

- Total test cases: 7
- Passed: 7
- Failed: 0

**Purchase Confirmation Message:**

`Thank you for your purchase today!`

## Framework Design

This project follows the Page Object Model (POM) design pattern.

- HomePage.js – Website navigation and city selection.
- FlightsPage.js – Flight search results and flight selection.
- PurchasePage.js – Passenger form validation, data entry and purchase submission.

## GitHub Repository

https://github.com/emeldarubavathi/cypress-qburst-blazedemo-mocha-automation-assignment1

---

**Project:** BlazeDemo Website Automation  
**Framework:** Mocha + Selenium WebDriver  
**Language:** JavaScript