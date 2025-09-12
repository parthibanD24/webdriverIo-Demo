import { getByXpath, getByCss } from './locatorUtils';
const pageObjects = {

    'About_component': getByXpath("//*[@id='headerMobileAccordian']/div[1] | (//a[contains(@href, 'about')])[1]"),
    'About_heading': getByXpath("//h1[normalize-space()='About']"),
    'hamburgerMenu': getByCss(".hamburger-icon"),
    'Places_to_go_component': getByXpath("//*[@id='headerMobileAccordian']/div[2] | (//a[contains(@href, 'places-to-go')])[1]"),
    'Things_to_do_component': getByXpath("//*[@id='headerMobileAccordian']/div[3] |(//a[contains(@href, 'things-to-do')])[1]"),
    'WhatsOn_component': getByXpath("//*[@id='headerMobileAccordian']/div[4] |(//a[contains(@href, 'whats-on')])[1]"),
    'Plan_your_trip_component': getByXpath("//*[@id='headerMobileAccordian']/div[5] | (//a[contains(@href, 'plan-your-trip')])[1]"),
    'Search_component': getByXpath("//span[@class='material-symbols-rounded search icon-medium icon-white']"),
    'Profile_icon_component': getByXpath("//span[@class='material-symbols-rounded profile icon-medium icon-white']"),
    'Cart_icon_component': getByXpath("//span[@class='material-symbols-rounded mi-cart icon-medium icon-white']"),
    'SignIn_component': getByXpath("//p[@class='sign-in-text']"),
    'cancel_button': getByCss("div[class='buttons d-none d-lg-flex justify-content-center'] button[type='button']"), 
    'continue_button': getByCss("div[class='buttons d-none d-lg-flex justify-content-center'] button[type='submit']"),
    'findBookingContent': getByXpath("//p[@class='find-bookings-content']"),
    'findBookingEmail': getByXpath("(//form[@class='content']//p[@class='body-semi-bold input-label'])[1]"),
    'Whishlist_component': getByXpath("//span[@class='material-symbols-rounded material-symbols-rounded-filled favorite wishlist-icon-mobile icon-small icon-white']"),
    'Explore_Alula': getByXpath("//div[@class='booking-bar']//p[@class='heading body-semi-bold'][normalize-space()='Explore AlUla']"),
    'Travel_dates': getByXpath("//div[@class='booking-bar']//p[@class='heading body-semi-bold'][normalize-space()='Travel dates']"),
    'Explore_Button': getByXpath("(//a[@type='button'][normalize-space()='Explore'])[4]"),
    'Explore_Alula_dropdown': getByXpath("(//div[@class='booking-bar']//button)[1]"),
    'Travel_dates_dropdown': getByXpath("(//*[@class='material-symbols-rounded arrow-down icon-earthy-green icon-large'])[2]"),
    'dropdown_options': "//li[@class='option d-flex']",
    'History and Heritage': getByXpath("//div[@class='booking-bar']//span[@data-value='heritage'][normalize-space()='History and Heritage']"),
    'Confirm_Button': getByXpath("//div[@class='litepicker center']//button[@type='button'][normalize-space()='Confirm']"),
    'Events': getByXpath("//div[@class='booking-bar']//span[@data-value='events'][normalize-space()='Events']"),
    'Concerts': getByXpath("//div[@class='booking-bar']//span[@data-value='concerts'][normalize-space()='Concerts']"),
    'Wellness': getByXpath("//div[@class='booking-bar']//span[@data-value='wellness'][normalize-space()='Wellness']"),
    'Arts and Culture': getByXpath("//div[@class='booking-bar']//span[@data-value='arts-and-culture'][normalize-space()='Arts and Culture']"),
    'Nature and Outdoors': getByXpath("//div[@class='booking-bar']//span[@data-value='nature-and-outdoors'][normalize-space()='Nature and Outdoors']"),
    'Adventure': getByXpath("//div[@class='booking-bar']//span[@data-value='adventure'][normalize-space()='Adventure']"),
    'Culinary Experiences': getByXpath("//div[@class='booking-bar']//span[@data-value='fbexperience'][normalize-space()='Culinary Experiences']"),
    'dateNum': getByXpath("//div[@class='litepicker center']//div[@class='month-item']//div[@class='day-item'][normalize-space()='23']"),
    'Contact_Us': getByXpath("//ul[@class='skinny-nav-menu d-flex']//a[@class='click-event-attached'][normalize-space()='Contact us']"),
    'Contact_Us_header': getByCss("h1.cmp-title__text"),
    'Contact_Us_content': getByXpath("(//*[@id='overview-component']/div)[1]"),
    'what you are looking for?': getByXpath("//*[@id='title-b36b584464']/h3"),
    'need_help_with_booking?': getByXpath("//*[@id='6']/h3"),
    'langSelectorMenu': getByXpath("//span[@class='display-name']"),
    'langSelectorMenu_options': "//*[contains (@class, 'language-drop-down-item')]",
    'component_options': "//*[contains (@class, 'l1Child d-flex')]"
}
export default class LandingPage {
    constructor() {
        this.pageObjects = pageObjects;
    }
}
