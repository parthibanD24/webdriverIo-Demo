import LoginPage from "./loginPage.object";
import EmailPage from "./emailPage.object";
import LandingPage from "./landingpage.object";

const loginPage = new LoginPage();
const emailPage = new EmailPage();
const landingPage = new LandingPage();

const pageObjects = {
    ...loginPage.pageObjects,
    ...emailPage.pageObjects,
    ...landingPage.pageObjects
};

module.exports = {
    loginPage,
    emailPage,
    landingPage,
    pageObjects
};