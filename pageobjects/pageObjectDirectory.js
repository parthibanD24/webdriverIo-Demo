import LoginPage from "./loginPage.object";
import EmailPage from "./emailPage.object";

const loginPage = new LoginPage();
const emailPage = new EmailPage();

const pageObjects = {
    ...loginPage.pageObjects,
    ...emailPage.pageObjects
};

module.exports = {
    loginPage,
    emailPage,
    pageObjects
};