const { When } = require('@wdio/cucumber-framework');
const { pageObjects } = require('../pageobjects/pageObjectDirectory');

When('I click on {string}', async function (objectKey) {
    const element = pageObjects[objectKey];
    if (!element) throw new Error(`Element for key '${objectKey}' not found in pageObjects.`);
    await element.click();
});

When('I enter {string} in {string}', async function(inputValue, objectKey) {
    const element = pageObjects[objectKey];
    if (!element) throw new Error(`Element for key '${objectKey}' not found in pageObjects.`);
    await element.click();
    await element.setValue(inputValue);
});
