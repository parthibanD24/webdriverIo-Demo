// Utility to launch browser and handle cookies
const { pageObjects } = require('../pageobjects/pageObjectDirectory');

async function launchAndHandleCookies(url) {
    const launchStart = Date.now();
    await browser.url(url);
    const launchEnd = Date.now();
    console.log('Browser launch and page load time:', (launchEnd - launchStart) + 'ms');
    // Only maximize window for desktop browsers (robust check)
    const caps = browser.capabilities;
    const isMobile = (
        (caps['bstack:options'] && caps['bstack:options'].realMobile) ||
        (caps['bstack:options'] && caps['bstack:options'].deviceName) ||
        (caps.deviceName) ||
        (caps.platformName && (caps.platformName.toLowerCase().includes('android') || caps.platformName.toLowerCase().includes('ios')))
    );
    if (!isMobile) {
        try {
            await browser.maximizeWindow();
        } catch (err) {
            console.warn('maximizeWindow not supported:', err.message);
        }
    }
    // Accept cookies if the button is present and clickable (improved for mobile)
    await browser.pause(1000); // Wait for possible mobile delay
    const cookieBtn = await pageObjects.acceptCookies;
    try {
        if (await cookieBtn.isExisting()) {
            await cookieBtn.waitForExist({ timeout: 10000 });
            await cookieBtn.waitForDisplayed({ timeout: 10000 });
            await cookieBtn.scrollIntoView();
            await browser.pause(500); // Extra wait for mobile rendering
            await cookieBtn.waitForClickable({ timeout: 10000 });
            await cookieBtn.click();
        }
    } catch (err) {
        // If not clickable, try again after short wait (mobile retry)
        try {
            await browser.pause(1000);
            if (await cookieBtn.isExisting() && await cookieBtn.isDisplayed()) {
                await cookieBtn.scrollIntoView();
                await cookieBtn.waitForClickable({ timeout: 5000 });
                await cookieBtn.click();
            }
        } catch (err2) {
            console.warn('Cookie accept button not interactable after retry:', err2.message);
        }
    }
}

module.exports = { launchAndHandleCookies };
