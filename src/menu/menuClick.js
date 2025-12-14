import { getMenuItems, applyEncoding } from '../utils.js';

export async function fetchMenuItemsAndHandleMenuClick(menuId, urlId, info) {
    try {
        const menuItems = await getMenuItems();
        if (menuItems) {
            handleMenuClick(menuItems, menuId, urlId, info);
        } else {
            console.error('No menu items found in storage');
        }
    } catch (error) {
        console.error('Error loading menu items from storage:', error);
    }
}

function handleMenuClick(menuItems, menuId, urlId, info) {
    // Validate menuItems structure
    if (!Array.isArray(menuItems)) {
        console.error('Menu items is not an array:', menuItems);
        return;
    }
    
    const menuItem = menuItems.find(item => item && item.id === menuId);
    if (menuItem) {
        // Validate urls array exists
        if (!menuItem.urls || !Array.isArray(menuItem.urls)) {
            console.error('Menu item has no valid urls array:', menuItem);
            return;
        }
        
        const url = menuItem.urls.find(url => url && url.id === urlId);
        if (url) {
            handleUrlAction(url, info);
        } else {
            console.error('URL not found for ID:', urlId);
        }
    } else {
        console.error('Menu item not found for ID:', menuId);
    }
}

function handleUrlAction(url, info) {
    // Validate url object
    if (!url || !url.url || !info || !info.selectionText) {
        console.error('Invalid url object or info:', { url, info });
        return;
    }
    
    let alteredText = info.selectionText;
    
    // Apply replacements first (before encoding)
    if (url.replace && typeof url.replace === 'object') {
        Object.entries(url.replace).forEach(([search, replace]) => {
            alteredText = alteredText.replaceAll(search, replace);
        });
    }
    
    // Apply encodings
    if (url.encodings && Array.isArray(url.encodings)) {
        url.encodings.forEach(encoding => {
            alteredText = applyEncoding(alteredText, encoding);
        });
    }

    const fullUrl = url.url + alteredText;
    
    // Validate final URL to prevent dangerous protocols
    try {
        const urlObj = new URL(fullUrl);
        if (urlObj.protocol === 'javascript:' || urlObj.protocol === 'data:' || urlObj.protocol === 'vbscript:') {
            console.error('Dangerous protocol detected, aborting:', urlObj.protocol);
            return;
        }
        chrome.tabs.create({ url: fullUrl });
    } catch (e) {
        console.error('Invalid URL generated:', fullUrl, e);
    }
}
