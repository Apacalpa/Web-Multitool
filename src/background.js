import { fetchMenuItemsAndCreateMenus, fetchMenuItemsFromFile } from './menu/menu.js';
import { fetchMenuItemsAndHandleMenuClick } from './menu/menuClick.js';
import { getMenuItems, MENU_ID_SEPARATOR } from './utils.js';

// Check if menuItems are stored in chrome.storage.sync
async function initializeMenus() {
    try {
        const menuItems = await getMenuItems();
        if (!menuItems) {
            await fetchMenuItemsFromFile();
        } else {
            await fetchMenuItemsAndCreateMenus();
        }
    } catch (error) {
        console.error('Error initializing menus:', error);
        // Try loading from file as fallback
        try {
            await fetchMenuItemsFromFile();
        } catch (fileError) {
            console.error('Failed to load menus from file:', fileError);
        }
    }
}

// Initialize menus on startup
initializeMenus();

chrome.contextMenus.onClicked.addListener((info, tab) => {
    if (info.menuItemId.includes(MENU_ID_SEPARATOR)) {
        const [menuId, urlId] = info.menuItemId.split(MENU_ID_SEPARATOR);
        fetchMenuItemsAndHandleMenuClick(menuId, urlId, info);
    }
});

chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
    console.log('Message received from options page:', message);
    if (message.refreshMenu) {
        fetchMenuItemsAndCreateMenus()
            .then(() => {
                sendResponse({ success: true });
            })
            .catch((error) => {
                console.error('Error refreshing menu:', error);
                sendResponse({ success: false, error: error.message });
            });
        return true; // Keep channel open for async response
    }
});

chrome.action.onClicked.addListener(() => {
    chrome.runtime.openOptionsPage();
});
