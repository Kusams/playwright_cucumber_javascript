# Playwright_Cucumber_Javascript

Playwright end-to-end test automation with Cucumber
## Pre Requisites
* clone the project
* npm install playwright --save-dev
* npm install cucumber --save-dev
* npm install cucumberjs-junitxml --save-dev
* npm install chai --save-dev


## Getting Started
To execute the tests

Define the scripts in package.json as follows :
```json
"scripts": {
    "test": "cucumber-js --parallel 1 -f json:report/report.json && node report.js && cat report/report.json | npx cucumber-junit > report/junitreport.xml"
  }
```
Execute the tests from command line `npm test`

## Credentials

Copy `tests/acceptance/support/credentials.example.json` to `credentials.json` (git-ignored) and fill it in,
or set `CUSTOMER_USERNAME` / `CUSTOMER_PASSWORD` (and `EMPLOYER_*`, `INVESTOR_*`) on CI.
