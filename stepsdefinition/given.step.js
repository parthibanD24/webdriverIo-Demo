const { Given } = require('@wdio/cucumber-framework');
const { launchAndHandleCookies } = require('./launchUtils');

Given('I open the login page', async function () {
	await launchAndHandleCookies(browser.options.baseUrl);
});