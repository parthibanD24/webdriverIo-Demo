const { When } = require('@wdio/cucumber-framework');
const { pageObjects } = require('../pageobjects/pageObjectDirectory');

When('I click on {string}', async function (objectKey) {
    const element = pageObjects[objectKey];
    if (!element) throw new Error(`Element for key '${objectKey}' not found in pageObjects.`);
    try {
        // Wait for element to exist and be displayed
        await element.waitForExist({ timeout: 30000 });
        await element.waitForDisplayed({ timeout: 30000 });
        console.log(`Element ${objectKey} is displayed`);

        // Add a small wait for any animations to complete
        await browser.pause(1000);

        // Try to scroll element into view first
        await element.scrollIntoView({ behavior: 'smooth', block: 'center' });
        await browser.pause(500);

        // Wait for element to be clickable and click
        await element.waitForClickable({ timeout: 10000 });
        await element.click();
        console.log(`Successfully clicked on element: ${objectKey}`);

    } catch (error) {
        console.error(`Error clicking on ${objectKey}:`, error.message);
        throw error;
    }
});


When('I enter {string} in {string}', async function (inputValue, objectKey) {
    const element = pageObjects[objectKey];
    if (!element) throw new Error(`Element for key '${objectKey}' not found in pageObjects.`);
    await element.click();
    await element.setValue(inputValue);
});

When('I navigate to homepage', async function () {
    const caps = browser.capabilities;
    const isMobile = (
        (caps['bstack:options'] && caps['bstack:options'].realMobile) ||
        (caps['bstack:options'] && caps['bstack:options'].deviceName) ||
        (caps.deviceName) ||
        (caps.platformName && (caps.platformName.toLowerCase().includes('android') || caps.platformName.toLowerCase().includes('ios')))
    );
    if (isMobile) {
        const hamburgerIcon = await $(".hamburger-icon");
        if (await hamburgerIcon.isExisting()) {
            await hamburgerIcon.waitForExist({ timeout: 10000 });
            await hamburgerIcon.waitForDisplayed({ timeout: 10000 });
            await hamburgerIcon.waitForClickable({ timeout: 10000 });
            await hamburgerIcon.click();
            console.log('Hamburger icon was present and clicked (mobile).');
        } else {
            console.log('Hamburger icon is not present (mobile).');
        }
    } else {
        console.log('Desktop mode: skipping hamburger menu click.');
    }
});

When('I scroll to {string}', async function (objectKey) {
    const element = await pageObjects[objectKey];
    if (!element) {
        throw new Error(`Element '${objectKey}' not found in pageObjects.`);
    }
    await element.waitForExist({ timeout: 10000 });
    await element.scrollIntoView();
    await browser.pause(500);
    console.log(`Scrolled to element: ${objectKey}`);
});

When('I open {string} dropdown', async function (objectKey) {
    const element = pageObjects[objectKey];
    if (!element) {
        throw new Error(`Element '${objectKey}' not found in pageObjects.`);
    }
    await element.waitForExist({ timeout: 10000 });
    await element.waitForDisplayed({ timeout: 10000 });
    await element.waitForClickable({ timeout: 10000 });
    await element.click();
    await browser.pause(5000);
    console.log(`Opened dropdown: ${objectKey}`);
});

When('I select {string}', async function (objectKey) {
    await browser.pause(5000);
    const element = pageObjects[objectKey];
    if (!element) throw new Error(`Element for key '${objectKey}' not found in pageObjects.`);
    await element.waitForExist({ timeout: 10000 });
    await element.waitForDisplayed({ timeout: 10000 });
    await element.waitForClickable({ timeout: 10000 });
    await browser.pause(500);
    await element.click();
        await browser.pause(5000);

    console.log(`Selected dropdown option: ${objectKey}`);
});

When('I hover to {string}', async function (objectKey) {
    const element = pageObjects[objectKey];
    if (!element) throw new Error(`Element for key '${objectKey}' not found in pageObjects.`);
    await element.waitForExist({ timeout: 10000 });
    await element.scrollIntoView();
    await element.moveTo();
    await browser.pause(1000); // Wait for any hover effect
    console.log(`Hovered to element: ${objectKey}`);
});
