/**
 * storage.js
 * Handles all LocalStorage persistence for preferences, reminders, and events.
 */
const StorageManager = (() => {
    const KEYS = {
        PREFS: 'eth_cal_prefs_v1',
        ITEMS: 'eth_cal_items_v1',
        CUSTOM_HOLIDAYS: 'eth_cal_custom_holidays_v1'
    };

    const defaultPrefs = {
        lang: 'am',
        theme: 'light',
        weekStart: 1 // 1 = Monday (ሰኞ), 0 = Sunday (እሑድ)
    };

    function getPrefs() {
        try {
            const raw = localStorage.getItem(KEYS.PREFS);
            return raw ? { ...defaultPrefs, ...JSON.parse(raw) } : { ...defaultPrefs };
        } catch (e) {
            return { ...defaultPrefs };
        }
    }

    function savePrefs(prefs) {
        localStorage.setItem(KEYS.PREFS, JSON.stringify(prefs));
    }

    function getItems() {
        try {
            const raw = localStorage.getItem(KEYS.ITEMS);
            return raw ? JSON.parse(raw) : [];
        } catch (e) {
            return [];
        }
    }

    function saveItems(items) {
        localStorage.setItem(KEYS.ITEMS, JSON.stringify(items));
    }

    function getCustomHolidays() {
        try {
            const raw = localStorage.getItem(KEYS.CUSTOM_HOLIDAYS);
            return raw ? JSON.parse(raw) : {};
        } catch (e) {
            return {};
        }
    }

    function saveCustomHolidays(map) {
        localStorage.setItem(KEYS.CUSTOM_HOLIDAYS, JSON.stringify(map));
    }

    function clearAll() {
        localStorage.removeItem(KEYS.PREFS);
        localStorage.removeItem(KEYS.ITEMS);
        localStorage.removeItem(KEYS.CUSTOM_HOLIDAYS);
    }

    return {
        getPrefs,
        savePrefs,
        getItems,
        saveItems,
        getCustomHolidays,
        saveCustomHolidays,
        clearAll
    };
})();