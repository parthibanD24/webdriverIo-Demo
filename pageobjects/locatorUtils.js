// Utility functions to get elements by XPath or CSS selector in WebdriverIO
function getByXpath(xpath) {
    return $(xpath);
}

function getByCss(cssSelector) {
    return $(cssSelector);
}

export { getByXpath, getByCss };
