import { getByXpath } from './locatorUtils';
const pageObjects ={
    "userIcom": getByXpath("//span[@class='material-symbols-rounded profile icon-medium icon-white']"),
    "findBookings": getByXpath("//a[@class='click-event-attached'][normalize-space()='Find Bookings']"),
    "acceptCookies": getByXpath("//button[contains(.,'Accept') or contains(.,'Agree') or contains(.,'OK') or contains(.,'Got it') or contains(.,'Allow') or contains(@id,'cookie') or contains(@class,'cookie')]") ,
    "crossButton": getByXpath("//button[@data-cmp-hook-text='find-bookings-close-button']//span[@class='material-symbols-rounded material-symbols-rounded-filled close icon-black icon-large']"),
    "findBookingheader": getByXpath("//h2[normalize-space()='Find Bookings']"),
}
export default class LoginPage {
    constructor() {
        this.pageObjects = pageObjects;
    }
}