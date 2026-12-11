/**
 * calendar.js
 * Authentic Ethiopian Calendar mathematical engine using Julian Day Number (JDN).
 * Verified against historical and future anchor dates (e.g., Meskerem 1, 2019 EC = Sep 11, 2026 GC).
 */
const EthCalendarEngine = (() => {
    // JDN offset for Ethiopian epoch (Meskerem 1, 1 EC = Aug 29, 8 CE Julian)
    const ETHIOPIC_EPOCH = 1723856;

    const MONTHS = [
        { num: 1, am: 'መስከረም', en: 'Meskerem' },
        { num: 2, am: 'ጥቅምት', en: 'Tikimt' },
        { num: 3, am: 'ኅዳር', en: 'Hidar' },
        { num: 4, am: 'ታኅሣሥ', en: 'Tahsas' },
        { num: 5, am: 'ጥር', en: 'Tir' },
        { num: 6, am: 'የካቲት', en: 'Yekatit' },
        { num: 7, am: 'መጋቢት', en: 'Megabit' },
        { num: 8, am: 'ሚያዝያ', en: 'Miazia' },
        { num: 9, am: 'ግንቦት', en: 'Ginbot' },
        { num: 10, am: 'ሰኔ', en: 'Sene' },
        { num: 11, am: 'ሐምሌ', en: 'Hamle' },
        { num: 12, am: 'ነሐሴ', en: 'Nehase' },
        { num: 13, am: 'ጳጉሜ', en: 'Pagume' }
    ];

    const GREG_MONTHS = [
        'January', 'February', 'March', 'April', 'May', 'June',
        'July', 'August', 'September', 'October', 'November', 'December'
    ];

    // Index 0 = Sunday ... 6 = Saturday
    const WEEKDAYS = [
        { am: 'እሑድ', en: 'Sunday', shortAm: 'እሑድ', shortEn: 'Sun' },
        { am: 'ሰኞ', en: 'Monday', shortAm: 'ሰኞ', shortEn: 'Mon' },
        { am: 'ማክሰኞ', en: 'Tuesday', shortAm: 'ማክሰ', shortEn: 'Tue' },
        { am: 'ረቡዕ', en: 'Wednesday', shortAm: 'ረቡዕ', shortEn: 'Wed' },
        { am: 'ሐሙስ', en: 'Thursday', shortAm: 'ሐሙስ', shortEn: 'Thu' },
        { am: 'ዓርብ', en: 'Friday', shortAm: 'ዓርብ', shortEn: 'Fri' },
        { am: 'ቅዳሜ', en: 'Saturday', shortAm: 'ቅዳሜ', shortEn: 'Sat' }
    ];

    /**
     * In the Ethiopian calendar, a year is a leap year (6 days in Pagume)
     * when (year % 4 === 3). E.g., 2015, 2019, 2023 EC.
     */
    function isEthLeapYear(year) {
        return ((year % 4) + 4) % 4 === 3;
    }

    function getEthMonthDays(year, month) {
        if (month < 1 || month > 13) return 0;
        if (month <= 12) return 30;
        return isEthLeapYear(year) ? 6 : 5;
    }

    function isValidEthDate(year, month, day) {
        if (!Number.isInteger(year) || !Number.isInteger(month) || !Number.isInteger(day)) return false;
        if (month < 1 || month > 13) return false;
        const maxDays = getEthMonthDays(year, month);
        return day >= 1 && day <= maxDays;
    }

    function isValidGregDate(year, month, day) {
        if (!Number.isInteger(year) || !Number.isInteger(month) || !Number.isInteger(day)) return false;
        if (month < 1 || month > 12 || day < 1) return false;
        const d = new Date(Date.UTC(year, month - 1, day));
        return d.getUTCFullYear() === year && (d.getUTCMonth() + 1) === month && d.getUTCDate() === day;
    }

    // Gregorian Date to Julian Day Number (JDN)
    function gregToJdn(year, month, day) {
        const a = Math.floor((14 - month) / 12);
        const y = year + 4800 - a;
        const m = month + 12 * a - 3;
        return day + Math.floor((153 * m + 2) / 5) + 365 * y +
               Math.floor(y / 4) - Math.floor(y / 100) + Math.floor(y / 400) - 32045;
    }

    // Julian Day Number (JDN) to Gregorian Date
    function jdnToGreg(jdn) {
        const a = jdn + 32044;
        const b = Math.floor((4 * a + 3) / 146097);
        const c = a - Math.floor((146097 * b) / 4);
        const d = Math.floor((4 * c + 3) / 1461);
        const e = c - Math.floor((1461 * d) / 4);
        const m = Math.floor((5 * e + 2) / 153);

        const day = e - Math.floor((153 * m + 2) / 5) + 1;
        const month = m + 3 - 12 * Math.floor(m / 10);
        const year = 100 * b + d - 4800 + Math.floor(m / 10);
        return { year, month, day };
    }

    // Ethiopian Date to Julian Day Number (JDN)
    function ethToJdn(year, month, day) {
        return (ETHIOPIC_EPOCH + 365) + 365 * (year - 1) + Math.floor(year / 4) + 30 * month + day - 31;
    }

    // Julian Day Number (JDN) to Ethiopian Date
    function jdnToEth(jdn) {
        const r = (jdn - ETHIOPIC_EPOCH) % 1461;
        const n = (r % 365) + 365 * Math.floor(r / 1460);
        const year = 4 * Math.floor((jdn - ETHIOPIC_EPOCH) / 1461) + Math.floor(r / 365) - Math.floor(r / 1460);
        const month = Math.floor(n / 30) + 1;
        const day = (n % 30) + 1;
        return { year, month, day };
    }

    function ethToGreg(year, month, day) {
        if (!isValidEthDate(year, month, day)) return null;
        const jdn = ethToJdn(year, month, day);
        return jdnToGreg(jdn);
    }

    function gregToEth(year, month, day) {
        if (!isValidGregDate(year, month, day)) return null;
        const jdn = gregToJdn(year, month, day);
        return jdnToEth(jdn);
    }

    // Returns 0 (Sunday) to 6 (Saturday)
    function getWeekdayIndexFromJdn(jdn) {
        return (jdn + 1) % 7;
    }

    function getEthWeekdayIndex(year, month, day) {
        return getWeekdayIndexFromJdn(ethToJdn(year, month, day));
    }

    function getTodayEth() {
        const now = new Date();
        return gregToEth(now.getFullYear(), now.getMonth() + 1, now.getDate());
    }

    function formatEthDate(ethDate, lang = 'am') {
        const m = MONTHS[ethDate.month - 1];
        if (lang === 'am') {
            return `${m.am} ${ethDate.day} ቀን ${ethDate.year} ዓ.ም.`;
        }
        return `${m.en} ${ethDate.day}, ${ethDate.year} E.C.`;
    }

    function formatGregDate(gregDate) {
        return `${GREG_MONTHS[gregDate.month - 1]} ${gregDate.day}, ${gregDate.year}`;
    }

    return {
        MONTHS,
        GREG_MONTHS,
        WEEKDAYS,
        isEthLeapYear,
        getEthMonthDays,
        isValidEthDate,
        isValidGregDate,
        ethToJdn,
        jdnToEth,
        gregToJdn,
        jdnToGreg,
        ethToGreg,
        gregToEth,
        getWeekdayIndexFromJdn,
        getEthWeekdayIndex,
        getTodayEth,
        formatEthDate,
        formatGregDate
    };
})();