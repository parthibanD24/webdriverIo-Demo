const { Given } = require('@wdio/cucumber-framework');
const { pageObjects } = require('../pageobjects/pageObjectDirectory');

Given('I open the login page', async function () {
	const launchStart = Date.now();
	await browser.url('https://www.experiencealula.com/en');
	const launchEnd = Date.now();
	console.log('Browser launch and page load time:', (launchEnd - launchStart) + 'ms');
	await browser.maximizeWindow();
	// Accept cookies if the button is present and clickable
	const cookieBtn = await pageObjects.acceptCookies;
	try {
		if (await cookieBtn.isExisting()) {
			await cookieBtn.waitForExist({ timeout: 10000 });
			await cookieBtn.waitForDisplayed({ timeout: 10000 });
			await cookieBtn.waitForClickable({ timeout: 10000 });
			await cookieBtn.click();
		}
	} catch (err) {
		// If not clickable, skip and continue
		console.warn('Cookie accept button not interactable:', err.message);
	}
});