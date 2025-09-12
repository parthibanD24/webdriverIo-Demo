import { getByXpath } from './locatorUtils';
const pageObjects ={
    "email": getByXpath("//input[@data-cmp-hook-text='find-bookings-input']"),
    "inputfield": getByXpath("//input[@data-cmp-hook-text='find-bookings-input']")
}
export default class EmailPage {
    constructor() {
        this.pageObjects = pageObjects;
    }
}