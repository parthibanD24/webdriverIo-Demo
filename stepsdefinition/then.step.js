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
	await element.scrollIntoView();
	await element.waitForExist({ timeout: 10000 });
	await element.waitForDisplayed({ timeout: 10000 });
	const isVisible = await element.isDisplayed();
	if (!isVisible) {
		throw new Error(`Element '${objectKey}' is not visible.`);
	}
});

Then('I should see {string} header', async (objectKey) => {
	const element = pageObjects[objectKey];
	if (!element) {
		throw new Error(`Element '${objectKey}' not found in pageObjects.`);
	}
	await element.scrollIntoView();
	const actualText = await element.getText();
    console.log('Text is' , actualText);
	const expectedText = pageContent[objectKey];
	expect(actualText).to.equal(expectedText);
});

Then('I should see {string} dropdown', async (objectKey) => {
	const element = pageObjects[objectKey];
	if (!element) {
		throw new Error(`Element '${objectKey}' not found in pageObjects.`);
	}
	await element.scrollIntoView();
	await element.waitForExist({ timeout: 10000 });
	await element.waitForDisplayed({ timeout: 10000 });
	const isVisible = await element.isDisplayed();
	if (!isVisible) {
		throw new Error(`Element '${objectKey}' is not visible.`);
	}
});

Then('I should see below options in {string}', async function (objectKey, dataTable) {
	// Get the expected options from the data table
	const expectedOptions = dataTable.raw().map(row => row[0]);
	console.log('Expected options:', expectedOptions);	
	// Wait for dropdown options to be loaded
	await browser.pause(2000);	
	// Find all dropdown options using the specified selector from page objects
	const dropdownOptionsSelector = pageObjects[objectKey];
	if (!dropdownOptionsSelector) {
		throw new Error(`Element '${objectKey}' not found in pageObjects.`);
	}	
	const dropdownOptions = await browser.$$(dropdownOptionsSelector);	
	if (dropdownOptions.length === 0) {
		throw new Error(`No dropdown options found with selector: ${dropdownOptionsSelector}`);
	}	
	console.log(`Found ${dropdownOptions.length} dropdown options`);	
	// Get text from all visible options
	const actualOptions = [];
	for (let option of dropdownOptions) {
		try {
			const isDisplayed = await option.isDisplayed();
			if (isDisplayed) {
				const text = await option.getText();
				if (text && text.trim()) {
					actualOptions.push(text.trim());
				}
			}
		} catch (error) {
			console.warn('Could not get text from option:', error.message);
		}
	}	
	console.log('Actual options found:', actualOptions);	
	// Validate each expected option is present
	const missingOptions = [];
	for (let expectedOption of expectedOptions) {
		const found = actualOptions.some(actualOption => 
			actualOption.toLowerCase().includes(expectedOption.toLowerCase()) ||
			expectedOption.toLowerCase().includes(actualOption.toLowerCase())
		);		
		if (!found) {
			missingOptions.push(expectedOption);
		}
	}	
	if (missingOptions.length > 0) {
		throw new Error(`Missing options in dropdown: ${missingOptions.join(', ')}. Found options: ${actualOptions.join(', ')}`);
	}
	console.log('All expected options are present in the dropdown');
});

Then('I should see {string} component', async (objectKey) => {
	const element = pageObjects[objectKey];
	if (!element) {
		throw new Error(`Element '${objectKey}' not found in pageObjects.`);
	}
	await element.scrollIntoView();
	await element.waitForExist({ timeout: 10000 });
	await element.waitForDisplayed({ timeout: 10000 });
	const isVisible = await element.isDisplayed();
	if (!isVisible) {
		throw new Error(`Element '${objectKey}' is not visible.`);
	}
});

Then('I should see {string} subheader', async (objectKey) => {
	const element = pageObjects[objectKey];
	if (!element) {
		throw new Error(`Element '${objectKey}' not found in pageObjects.`);
	}
	await element.scrollIntoView();
	await element.waitForExist({ timeout: 10000 });
	await element.waitForDisplayed({ timeout: 10000 });
	const isVisible = await element.isDisplayed();
	if (!isVisible) {
		throw new Error(`Element '${objectKey}' is not visible.`);
	}
});


