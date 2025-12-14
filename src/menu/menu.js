import { getMenuItems, MENU_ID_SEPARATOR, MAIN_MENU_ID } from '../utils.js';

export async function fetchMenuItemsAndCreateMenus() {
    try {
        const menuItems = await getMenuItems();
        if (menuItems) {            
            createMenus(menuItems);
        } else {
            // Fallback to file if no items in storage
            await fetchMenuItemsFromFile();
        }
    } catch (error) {
        console.error('Error loading menu items from storage:', error);
        // Try loading from file as fallback
        try {
            await fetchMenuItemsFromFile();
        } catch (fileError) {
            console.error('Error loading menu items from file:', fileError);
        }
    }
}

export async function fetchMenuItemsFromFile() {
    try {
        const response = await fetch(chrome.runtime.getURL('menuItems.json'));
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        const menuItems = await response.json();
        createMenus(menuItems);
        
        // Save to storage for future use
        chrome.storage.sync.set({ 'menuItems': menuItems }, () => {
            if (chrome.runtime.lastError) {
                console.error('Error saving menu items to storage:', chrome.runtime.lastError.message);
            }
        });
    } catch (error) {
        console.error('Error loading menu items from file:', error);
        throw error; // Re-throw for caller to handle
    }
}

function createMenus(menuItems) {
    // Validate menuItems
    if (!Array.isArray(menuItems)) {
        console.error('Menu items is not an array:', menuItems);
        return;
    }
    
    chrome.contextMenus.removeAll(() => { // Remove all existing context menu items
        if (chrome.runtime.lastError) {
            console.error('Error removing context menus:', chrome.runtime.lastError.message);
            return;
        }
        createMainMenu();
        menuItems.forEach(menuItem => {
            if (menuItem && menuItem.id && menuItem.title) {
                createMenuItem(menuItem);
            } else {
                console.warn('Skipping invalid menu item:', menuItem);
            }
        });
    });
}


function createMainMenu() {
    chrome.contextMenus.create({
        id: MAIN_MENU_ID,
        title: "Web Multi-tool",
        contexts: ["selection"]
    }, () => {
        if (chrome.runtime.lastError) {
            console.error('Error creating main menu:', chrome.runtime.lastError.message);
        }
    });
}

function createMenuItem(menuItem, parentId = null) {
    const menuId = parentId ? parentId + MENU_ID_SEPARATOR + menuItem.id : menuItem.id;
    const parentMenuId = parentId ? parentId + MENU_ID_SEPARATOR : "";
    if (menuItem.urls && Array.isArray(menuItem.urls)) {
        createMenuWithSubItems(menuItem, menuId, parentMenuId);
    } else {
        createSingleMenuItem(menuItem, menuId, parentMenuId);
    }
}

function createMenuWithSubItems(menuItem, menuId, parentMenuId) {
    chrome.contextMenus.create({
        id: menuId,
        title: menuItem.title,
        contexts: ["selection"],
        parentId: parentMenuId + (menuItem.parentId || MAIN_MENU_ID)
    }, () => {
        if (chrome.runtime.lastError) {
            console.error(`Error creating menu '${menuItem.title}':`, chrome.runtime.lastError.message);
        }
    });
    
    menuItem.urls.forEach(url => {
        if (url && url.id && url.name) {
            createSingleMenuItem(url, menuId + MENU_ID_SEPARATOR + url.id, menuId);
        } else {
            console.warn('Skipping invalid URL item:', url);
        }
    });
}

function createSingleMenuItem(item, itemId, parentId) {
    chrome.contextMenus.create({
        id: itemId,
        title: item.name || item.title,
        contexts: ["selection"],
        parentId: parentId
    }, () => {
        if (chrome.runtime.lastError) {
            console.error(`Error creating menu item '${item.name || item.title}':`, chrome.runtime.lastError.message);
        }
    });
}
