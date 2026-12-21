const {expect} = require("chai");

const {test} = require('@playwright/test');
const fs = require('fs');
const path = require('path');

// Credentials come from <TYPE>_USERNAME / <TYPE>_PASSWORD variables (CI) or the git-ignored
// tests/acceptance/support/credentials.json (see credentials.example.json), never from the repo.
const credentialsFile = path.join(__dirname, '../support/credentials.json');

function getCredential(typeOfLogin, field) {
    const variable = `${typeOfLogin}_${field}`.toUpperCase();
    const stored = fs.existsSync(credentialsFile) ? JSON.parse(fs.readFileSync(credentialsFile, 'utf8')) : {};
    const value = process.env[variable] || (stored[typeOfLogin] || {})[field];
    if (!value) {
        throw new Error(`Missing ${variable}; see credentials.example.json`);
    }
    return value;
}

async function waitForLoadingTheElement(timeOut){
    await setTimeout(() => {console.log("waited for "+timeOut+ "seconds")}, timeOut);
}
async function waitForAngular(page) {
    await page.evaluate(async () => {
        // @ts-expect-error
        if (window.getAllAngularTestabilities) {
            // @ts-expect-error
            await Promise.all(window.getAllAngularTestabilities().map(whenStable));
            // @ts-expect-error
            async function whenStable(testability) {
                return new Promise((res) => testability.whenStable(res) );
            }
        }
    });
}

exports.LoginPage = class LoginPage {

    /**
     * @param {import('@playwright/test').Page} page
     */

    async goto() {
        await page.goto('https://demo.guru99.com/test/newtours/index.php', {waitUntil: 'networkidle'});
    }

    async login(typeOfLogin) {
        await page.locator('input[name="userName"]').fill(getCredential(typeOfLogin, 'Username'));
        await page.locator('input[name="password"]').fill(getCredential(typeOfLogin, 'Password'));
        await page.locator('text=Submit').click();
    }

    async homePageDisplayed() {
             const successfullLoginMessage = page.locator('text=Login Successfully');
            // //await page.waitForLoadState('networkidle'); // This resolves after 'networkidle'
            await successfullLoginMessage.waitFor();

    }
}