const { Given } = require('@wdio/cucumber-framework');
const { pageObjects } = require('../pageobjects/pageObjectDirectory');

Given('I open the login page', async function () {
	await browser.url('https://www.experiencealula.com/en');
});