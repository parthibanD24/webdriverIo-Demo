const { Then } = require('@wdio/cucumber-framework');
const { pageObjects } = require('../pageobjects/pageObjectDirectory');
const pageContent = require('../pageContents/pageContentDirectory');
const chai = require('chai');
const expect = chai.expect;

Then('I should see {string}', async (objectKey) => {
	const element = pageObjects[objectKey];
	if (!element) {
		throw new Error(`Element '${objectKey}' not found in pageObjects.`);
	}
	const isVisible = await element.isDisplayed();
	if (!isVisible) {
		throw new Error(`Element '${objectKey}' is not visible.`);
	}
});

Then('I should see the header {string}', async (objectKey) => {
	const element = pageObjects[objectKey];
	if (!element) {
		throw new Error(`Element '${objectKey}' not found in pageObjects.`);
	}
	const actualText = await element.getText();
    console.log('Text is' , actualText);
	const expectedText = pageContent[objectKey];
	expect(actualText).to.equal(expectedText);
});


