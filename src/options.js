import { getMenuItems, saveMenuItems, validateMenuItems, sendMessageToBackground } from './utils.js';

document.addEventListener('DOMContentLoaded', function () {
    const jsonDisplay = document.getElementById('jsonDisplay');
    const saveButton = document.getElementById('saveButton');
    const importButton = document.getElementById('importButton');
    const exportButton = document.getElementById('exportButton');
    const fileInput = document.getElementById('fileInput');
    const statusMessage = document.getElementById('statusMessage');

    const editor = CodeMirror.fromTextArea(document.getElementById('jsonDisplay'), {
        lineNumbers: true,
        mode: "application/json",
        gutters: ["CodeMirror-lint-markers"],
        lint: true
    });

    
    // Function to fetch and display menuItems.json
    async function displayMenuItemsJSON() {
        try {
            const menuItems = await getMenuItems();
            if (menuItems) {
                const menuItemsJSON = JSON.stringify(menuItems, null, 2);
                editor.setValue(menuItemsJSON);
            } else {
                editor.setValue('[]');
                showStatus('No menu items found. Add your configuration above.', 'info');
            }
        } catch (error) {
            console.error('Error loading menu items from storage:', error);
            showStatus('Error loading menu items: ' + error.message, 'error');
        }
    }
    
    // Function to show status messages
    function showStatus(message, type = 'success') {
        statusMessage.textContent = message;
        statusMessage.className = `alert alert-${type === 'error' ? 'danger' : type === 'info' ? 'info' : 'success'}`;
        statusMessage.style.display = 'block';
        
        // Auto-hide after 5 seconds for success messages
        if (type === 'success') {
            setTimeout(() => {
                statusMessage.style.display = 'none';
            }, 5000);
        }
    }


    async function saveMenuItemsJSON(jsonContent) {
        try {
            // Parse JSON
            const parsedJSON = JSON.parse(jsonContent);
            
            // Validate structure
            const validation = validateMenuItems(parsedJSON);
            if (!validation.valid) {
                const errorMsg = 'Invalid menu configuration:\n\n' + validation.errors.join('\n');
                showStatus(errorMsg, 'error');
                console.error('Validation errors:', validation.errors);
                return;
            }
            
            // Save to storage
            await saveMenuItems(parsedJSON);
            await displayMenuItemsJSON();
            showStatus('Menu configuration saved successfully!', 'success');
            
            // Notify background script
            try {
                await sendMessageToBackground({ refreshMenu: true });
            } catch (error) {
                console.error('Error notifying background script:', error);
                showStatus('Saved, but failed to refresh menus. Try reloading the extension.', 'info');
            }
        } catch (error) {
            if (error instanceof SyntaxError) {
                showStatus('Invalid JSON format: ' + error.message, 'error');
            } else {
                showStatus('Error saving menu items: ' + error.message, 'error');
            }
            console.error('Error saving JSON:', error);
        }
    }

    function importMenuItemsJSON(file) {
        const reader = new FileReader();
        reader.onload = async function (event) {
            try {
                const importedJSON = event.target.result;
                editor.setValue(importedJSON);
                await saveMenuItemsJSON(importedJSON);
            } catch (error) {
                console.error('Error importing JSON:', error);
                showStatus('Error importing JSON file: ' + error.message, 'error');
            }
        };
        reader.onerror = function () {
            const errorMsg = reader.error ? reader.error.message : 'Unknown error';
            console.error('Error reading file:', reader.error);
            showStatus('Error reading file: ' + errorMsg, 'error');
        };
        reader.readAsText(file);
    }

    async function exportMenuItemsJSON() {
        let url;
        try {
            const menuItems = await getMenuItems();
            if (menuItems) {
                const menuItemsJSON = JSON.stringify(menuItems, null, 2);
                const blob = new Blob([menuItemsJSON], { type: 'application/json' });
                url = URL.createObjectURL(blob);
                const a = document.createElement('a');
                a.href = url;
                a.download = 'menuItems.json';
                a.click();
                showStatus('Menu configuration exported successfully!', 'success');
            } else {
                showStatus('No menu items to export.', 'info');
            }
        } catch (error) {
            console.error('Error exporting menu items:', error);
            showStatus('Error exporting menu items: ' + error.message, 'error');
        } finally {
            // Clean up blob URL
            if (url) {
                setTimeout(() => URL.revokeObjectURL(url), 100);
            }
        }
    }
    
    displayMenuItemsJSON();

    saveButton.addEventListener('click', function () {
        saveMenuItemsJSON(editor.getValue());
    });

    importButton.addEventListener('click', function () {
        fileInput.click();
    });

    fileInput.addEventListener('change', function () {
        const file = fileInput.files[0];
        if (file) {
            importMenuItemsJSON(file);
        }
    });

    exportButton.addEventListener('click', function () {
        exportMenuItemsJSON();
    });
});
