import { importUrl } from "./import-url.js";

const MENU_PAGE = "add-page";
const MENU_LINK = "add-link";

chrome.runtime.onInstalled.addListener(() => {
    chrome.contextMenus.create({ id: MENU_PAGE, title: chrome.i18n.getMessage("menuPage"), contexts: ["page"] });
    chrome.contextMenus.create({ id: MENU_LINK, title: chrome.i18n.getMessage("menuLink"), contexts: ["link"] });
});

function add(pageUrl) {
    const url = importUrl(pageUrl);
    if (url) chrome.tabs.create({ url });
}

chrome.contextMenus.onClicked.addListener((info) => add(info.menuItemId === MENU_LINK ? info.linkUrl : info.pageUrl));
// The toolbar button: activeTab grants the current tab's address on this click only.
chrome.action.onClicked.addListener((tab) => add(tab.url));
