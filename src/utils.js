/**
 * Shared utility functions for the Web Multi-tool extension
 */

// Constants
export const MENU_ID_SEPARATOR = '|';
export const MAIN_MENU_ID = 'mainMenu';
export const STORAGE_KEY = 'menuItems';

// Storage quota limits for chrome.storage.sync
export const QUOTA_BYTES = 102400; // 100KB total limit
export const QUOTA_BYTES_PER_ITEM = 8192; // 8KB per item

/**
 * Get menu items from chrome storage
 * @returns {Promise<Array>} Promise that resolves to menu items array
 */
export function getMenuItems() {
    return new Promise((resolve, reject) => {
        chrome.storage.sync.get(STORAGE_KEY, (result) => {
            if (chrome.runtime.lastError) {
                reject(new Error(chrome.runtime.lastError.message));
            } else {
                resolve(result[STORAGE_KEY] || null);
            }
        });
    });
}

/**
 * Save menu items to chrome storage with quota validation
 * @param {Array} menuItems - Menu items to save
 * @returns {Promise<void>} Promise that resolves when saved
 */
export function saveMenuItems(menuItems) {
    return new Promise((resolve, reject) => {
        // Validate size
        const serialized = JSON.stringify(menuItems);
        const sizeInBytes = new Blob([serialized]).size;
        
        if (sizeInBytes > QUOTA_BYTES_PER_ITEM) {
            reject(new Error(`Menu configuration is too large (${sizeInBytes} bytes). Maximum size is ${QUOTA_BYTES_PER_ITEM} bytes.`));
            return;
        }
        
        chrome.storage.sync.set({ [STORAGE_KEY]: menuItems }, () => {
            if (chrome.runtime.lastError) {
                reject(new Error(chrome.runtime.lastError.message));
            } else {
                resolve();
            }
        });
    });
}

/**
 * Validate menu items structure
 * @param {Array} menuItems - Menu items to validate
 * @returns {Object} {valid: boolean, errors: Array<string>}
 */
export function validateMenuItems(menuItems) {
    const errors = [];
    
    if (!Array.isArray(menuItems)) {
        return { valid: false, errors: ['Menu items must be an array'] };
    }
    
    const seenIds = new Set();
    
    menuItems.forEach((item, index) => {
        if (!item.id || typeof item.id !== 'string') {
            errors.push(`Item at index ${index}: Missing or invalid 'id' field`);
        } else if (seenIds.has(item.id)) {
            errors.push(`Item at index ${index}: Duplicate id '${item.id}'`);
        } else {
            seenIds.add(item.id);
        }
        
        if (!item.title || typeof item.title !== 'string') {
            errors.push(`Item at index ${index}: Missing or invalid 'title' field`);
        }
        
        if (item.urls !== undefined) {
            if (!Array.isArray(item.urls)) {
                errors.push(`Item at index ${index}: 'urls' must be an array`);
            } else {
                const urlIds = new Set();
                item.urls.forEach((url, urlIndex) => {
                    if (!url.id || typeof url.id !== 'string') {
                        errors.push(`Item '${item.id}', URL at index ${urlIndex}: Missing or invalid 'id'`);
                    } else if (urlIds.has(url.id)) {
                        errors.push(`Item '${item.id}', URL at index ${urlIndex}: Duplicate URL id '${url.id}'`);
                    } else {
                        urlIds.add(url.id);
                    }
                    
                    if (!url.name || typeof url.name !== 'string') {
                        errors.push(`Item '${item.id}', URL at index ${urlIndex}: Missing or invalid 'name'`);
                    }
                    
                    if (!url.url || typeof url.url !== 'string') {
                        errors.push(`Item '${item.id}', URL at index ${urlIndex}: Missing or invalid 'url'`);
                    } else {
                        // Validate URL format and prevent dangerous protocols
                        try {
                            const urlObj = new URL(url.url.startsWith('http') ? url.url : 'https://' + url.url);
                            if (urlObj.protocol === 'javascript:' || urlObj.protocol === 'data:' || urlObj.protocol === 'vbscript:') {
                                errors.push(`Item '${item.id}', URL at index ${urlIndex}: Dangerous protocol '${urlObj.protocol}' not allowed`);
                            }
                        } catch (e) {
                            // URL might be incomplete (expecting text to be appended), which is OK
                        }
                    }
                    
                    // Validate encodings if present
                    if (url.encodings !== undefined) {
                        if (!Array.isArray(url.encodings)) {
                            errors.push(`Item '${item.id}', URL at index ${urlIndex}: 'encodings' must be an array`);
                        } else {
                            const validEncodings = ['urlencode', 'base64'];
                            url.encodings.forEach(encoding => {
                                if (!validEncodings.includes(encoding)) {
                                    errors.push(`Item '${item.id}', URL at index ${urlIndex}: Invalid encoding '${encoding}'. Valid options: ${validEncodings.join(', ')}`);
                                }
                            });
                        }
                    }
                    
                    // Validate replace if present
                    if (url.replace !== undefined && typeof url.replace !== 'object') {
                        errors.push(`Item '${item.id}', URL at index ${urlIndex}: 'replace' must be an object`);
                    }
                });
            }
        }
        
        // Validate parentId if present
        if (item.parentId !== undefined && typeof item.parentId !== 'string') {
            errors.push(`Item at index ${index}: 'parentId' must be a string`);
        }
    });
    
    return {
        valid: errors.length === 0,
        errors
    };
}

/**
 * Apply encoding to text
 * @param {string} text - Text to encode
 * @param {string} encoding - Encoding type
 * @returns {string} Encoded text
 */
export function applyEncoding(text, encoding) {
    switch (encoding) {
        case 'urlencode':
            return encodeURIComponent(text);
        case 'base64':
            // Properly handle Unicode characters
            try {
                return btoa(unescape(encodeURIComponent(text)));
            } catch (e) {
                console.error('Base64 encoding failed:', e);
                return text;
            }
        default:
            console.warn(`Unknown encoding: ${encoding}`);
            return text;
    }
}

/**
 * Send message to background script with error handling
 * @param {Object} message - Message to send
 * @returns {Promise<any>} Promise that resolves with response
 */
export function sendMessageToBackground(message) {
    return new Promise((resolve, reject) => {
        chrome.runtime.sendMessage(message, (response) => {
            if (chrome.runtime.lastError) {
                reject(new Error(chrome.runtime.lastError.message));
            } else {
                resolve(response);
            }
        });
    });
}
