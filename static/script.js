/**
 * DOS-Style Menu System JavaScript
 * Keyboard navigation: Arrow keys and Enter
 */

document.addEventListener('DOMContentLoaded', function() {
    initKeyboardMenu();
});

/**
 * Initialize keyboard-controlled menu
 */
function initKeyboardMenu() {
    const menuItems = document.querySelectorAll('.menu-item');
    let selectedIndex = 0;

    if (menuItems.length === 0) {
        return;
    }

    /**
     * Update the selected menu item
     */
    function updateSelection(newIndex) {
        menuItems[selectedIndex].classList.remove('selected');
        selectedIndex = newIndex;
        menuItems[selectedIndex].classList.add('selected');
    }

    /**
     * Handle keyboard events
     */
    document.addEventListener('keydown', function(event) {
        switch (event.key) {
            case 'ArrowUp':
                event.preventDefault();
                if (selectedIndex > 0) {
                    updateSelection(selectedIndex - 1);
                }
                break;

            case 'ArrowDown':
                event.preventDefault();
                if (selectedIndex < menuItems.length - 1) {
                    updateSelection(selectedIndex + 1);
                }
                break;

            case 'Enter':
                event.preventDefault();
                const url = menuItems[selectedIndex].dataset.url;
                if (url && url !== '#') {
                    window.location.href = url;
                }
                break;
        }
    });

    /**
     * Handle mouse click on menu items
     */
    menuItems.forEach(function(item, index) {
        item.addEventListener('click', function() {
            updateSelection(index);
            const url = item.dataset.url;
            if (url && url !== '#') {
                window.location.href = url;
            }
        });
    });
}
