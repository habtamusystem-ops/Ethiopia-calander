/**
 * reminders.js
 * Manages personal reminders and scheduled events stored in LocalStorage.
 */
const RemindersManager = (() => {
    function getAll() {
        return StorageManager.getItems();
    }

    function getByType(type) {
        return getAll().filter(item => item.type === type);
    }

    function getOnDate(year, month, day) {
        return getAll().filter(
            item => item.year === year && item.month === month && item.day === day
        );
    }

    function saveItem(data) {
        if (!EthCalendarEngine.isValidEthDate(data.year, data.month, data.day)) {
            throw new Error('INVALID_DATE');
        }
        const items = getAll();
        if (data.id) {
            const idx = items.findIndex(i => i.id === data.id);
            if (idx !== -1) {
                items[idx] = { ...items[idx], ...data };
            }
        } else {
            items.push({
                ...data,
                id: 'item_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6),
                createdAt: Date.now()
            });
        }
        StorageManager.saveItems(items);
        scheduleLocalNotification(data);
    }

    function deleteItem(id) {
        const items = getAll().filter(i => i.id !== id);
        StorageManager.saveItems(items);
    }

    function getUpcoming(limit = 5) {
        const today = EthCalendarEngine.getTodayEth();
        const todayJdn = EthCalendarEngine.ethToJdn(today.year, today.month, today.day);

        return getAll()
            .map(item => ({
                ...item,
                jdn: EthCalendarEngine.ethToJdn(item.year, item.month, item.day)
            }))
            .filter(item => item.jdn >= todayJdn)
            .sort((a, b) => a.jdn - b.jdn)
            .slice(0, limit);
    }

    function scheduleLocalNotification(item) {
        if ('Notification' in window && Notification.permission === 'granted') {
            const today = EthCalendarEngine.getTodayEth();
            if (item.year === today.year && item.month === today.month && item.day === today.day) {
                new Notification('የኢትዮጵያ ቀን መቁጠሪያ - ማስታወሻ', {
                    body: item.title
                });
            }
        }
    }

    return {
        getAll,
        getByType,
        getOnDate,
        saveItem,
        deleteItem,
        getUpcoming
    };
})();