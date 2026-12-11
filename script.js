/**
 * script.js
 * Main UI controller, bilingual i18n dictionary, event listeners, and rendering logic.
 */
const I18N = {
    am: {
        appTitle: 'የኢትዮጵያ ቀን መቁጠሪያ',
        appSubtitle: 'ባህረ ሐሳብ እና የበዓላት መቁጠሪያ',
        navHome: 'ዋና ገጽ',
        navCalendar: 'ወርሃዊ ቀን መቁጠሪያ',
        navConverter: 'ቀን መቀየሪያ',
        navHolidays: 'በዓላት',
        navReminders: 'ማስታወሻዎች',
        navEvents: 'ፕሮግራሞች',
        navCulture: 'ባህልና ታሪክ',
        navSettings: 'ቅንብሮች',
        navAbout: 'ስለ አፑ',
        todayLabel: 'ዛሬ',
        quickCalendar: 'ወርሃዊ ካላንደር',
        quickConverter: 'ቀን መቀየሪያ',
        quickAddReminder: 'ማስታወሻ መዝግብ',
        quickHolidays: 'የዓመቱ በዓላት',
        upcomingHolidaysTitle: 'መጪ በዓላት',
        upcomingRemindersTitle: 'መጪ ማስታወሻዎች እና ፕሮግራሞች',
        todayBtn: 'ዛሬ',
        legendToday: 'ዛሬ',
        legendHoliday: 'በዓል',
        legendEvent: 'ማስታወሻ/ፕሮግራም',
        leapYearBadge: 'ዘመነ ዮሐንስ (ጳጉሜ 6 ቀን)',
        normalYearBadge: 'መደበኛ ዓመት (ጳጉሜ 5 ቀን)',
        ethToGregTitle: 'ከኢትዮጵያዊ ወደ ጎርጎርዮሳዊ (Gregorian)',
        gregToEthTitle: 'ከጎርጎርዮሳዊ (Gregorian) ወደ ኢትዮጵያዊ',
        monthLabel: 'ወር',
        dayLabel: 'ቀን',
        yearLabel: 'ዓመት',
        convertBtn: 'ቀይር',
        invalidDateMsg: 'ስህተት፡ ያስገቡት ቀን ትክክል አይደለም! (ለምሳሌ ጳጉሜ በመደበኛ ዓመት 5 ቀን ብቻ ነው)',
        holidaysPageTitle: 'የኢትዮጵያ በዓላት እና ክብረ በዓላት',
        filterAll: 'ሁሉም',
        filterPublic: 'ብሔራዊ በዓላት',
        filterOrthodox: 'የኦርቶዶክስ በዓላት',
        filterIslamic: 'የእስልምና በዓላት',
        publicBadge: 'ብሔራዊ የዕረፍት ቀን',
        religiousBadge: 'ሃይማኖታዊ በዓል',
        addReminderTitle: 'አዲስ ማስታወሻ መዝግብ',
        editReminderTitle: 'ማስታወሻ አስተካክል',
        titleLabel: 'ርዕስ',
        categoryLabel: 'ምድብ',
        descLabel: 'ዝርዝር መግለጫ',
        saveBtn: 'አስቀምጥ',
        cancelBtn: 'ሰርዝ',
        savedRemindersTitle: 'የተመዘገቡ ማስታወሻዎች',
        addEventTitle: 'አዲስ ፕሮግራም (Event) መዝግብ',
        eventTitleLabel: 'የፕሮግራሙ ስም',
        locationLabel: 'ቦታ (Location)',
        saveEventBtn: 'ፕሮግራም መዝግብ',
        savedEventsTitle: 'የተመዘገቡ ፕሮግራሞች',
        noItemsMsg: 'ምንም የተመዘገበ መረጃ የለም።',
        settingsTitle: 'ቅንብሮች (Settings)',
        setLangTitle: 'ቋንቋ (Language)',
        setLangDesc: 'የመተግበሪያውን ቋንቋ ይምረጡ',
        setThemeTitle: 'ገጽታ (Theme)',
        setThemeDesc: 'የብርሃን ወይም የጨለማ ገጽታ ይምረጡ',
        themeLight: 'ብርሃን (Light Mode)',
        themeDark: 'ጨለማ (Dark Mode)',
        setWeekStartTitle: 'የሳምንቱ መጀመሪያ ቀን',
        setWeekStartDesc: 'በካላንደሩ ላይ ሳምንቱ የሚጀምርበት ቀን',
        sunday: 'እሑድ (Sunday)',
        monday: 'ሰኞ (Monday)',
        setNotifTitle: 'ማሳወቂያዎች (Notifications)',
        setNotifDesc: 'ለማስታወሻዎች ማንቂያ ፍቀድ',
        enableNotifBtn: 'ፍቀድ',
        setClearTitle: 'መረጃዎችን አጥፋ',
        setClearDesc: 'ሁሉንም የተመዘገቡ ማስታወሻዎች እና ቅንብሮች ያጠፋል',
        clearDataBtn: 'ሁሉንም አጥፋ',
        aboutTitle: 'ስለ የኢትዮጵያ ቀን መቁጠሪያ',
        aboutDesc: 'ይህ አፕሊኬሽን ለኢትዮጵያውያን ተማሪዎች፣ መምህራን፣ ቤተሰቦች እና ባለሙያዎች ታስቦ የተዘጋጀ ዘመናዊ የኢትዮጵያ ቀን መቁጠሪያ ነው። ባለ 13 ወር የኢትዮጵያ ዘመን አቆጣጠርን፣ ትክክለኛ የቀን መቀየሪያን፣ ብሔራዊና ሃይማኖታዊ በዓላትን እንዲሁም የግል ማስታወሻዎችን ያለ ኢንተርኔት (Offline) መጠቀም ያስችላል።',
        addRemForDateBtn: '+ በዚህ ቀን ማስታወሻ መዝግብ',
        confirmClear: 'እርግጠኛ ነዎት ሁሉንም የተመዘገቡ መረጃዎች ማጥፋት ይፈልጋሉ?'
    },
    en: {
        appTitle: 'Ethiopian Calendar',
        appSubtitle: 'Bahire Hasab & Holiday Tracker',
        navHome: 'Dashboard',
        navCalendar: 'Monthly Calendar',
        navConverter: 'Date Converter',
        navHolidays: 'Holidays',
        navReminders: 'Reminders',
        navEvents: 'Events',
        navCulture: 'Culture',
        navSettings: 'Settings',
        navAbout: 'About',
        todayLabel: 'TODAY',
        quickCalendar: 'Monthly View',
        quickConverter: 'Date Converter',
        quickAddReminder: 'Add Reminder',
        quickHolidays: 'Holidays',
        upcomingHolidaysTitle: 'Upcoming Holidays',
        upcomingRemindersTitle: 'Upcoming Reminders & Events',
        todayBtn: 'Today',
        legendToday: 'Today',
        legendHoliday: 'Holiday',
        legendEvent: 'Reminder/Event',
        leapYearBadge: 'Leap Year (Pagume has 6 days)',
        normalYearBadge: 'Regular Year (Pagume has 5 days)',
        ethToGregTitle: 'Ethiopian to Gregorian',
        gregToEthTitle: 'Gregorian to Ethiopian',
        monthLabel: 'Month',
        dayLabel: 'Day',
        yearLabel: 'Year',
        convertBtn: 'Convert',
        invalidDateMsg: 'Error: Invalid date entered! (e.g., Pagume has 5 days in regular years)',
        holidaysPageTitle: 'Ethiopian Holidays & Celebrations',
        filterAll: 'All',
        filterPublic: 'Public Holidays',
        filterOrthodox: 'Orthodox',
        filterIslamic: 'Islamic',
        publicBadge: 'Public Holiday',
        religiousBadge: 'Religious Observance',
        addReminderTitle: 'Add New Reminder',
        editReminderTitle: 'Edit Reminder',
        titleLabel: 'Title',
        categoryLabel: 'Category',
        descLabel: 'Description',
        saveBtn: 'Save',
        cancelBtn: 'Cancel',
        savedRemindersTitle: 'Saved Reminders',
        addEventTitle: 'Add New Event',
        eventTitleLabel: 'Event Name',
        locationLabel: 'Location',
        saveEventBtn: 'Save Event',
        savedEventsTitle: 'Saved Events',
        noItemsMsg: 'No items saved yet.',
        settingsTitle: 'Settings',
        setLangTitle: 'Language',
        setLangDesc: 'Choose application display language',
        setThemeTitle: 'Theme',
        setThemeDesc: 'Switch between Light and Dark mode',
        themeLight: 'Light Mode',
        themeDark: 'Dark Mode',
        setWeekStartTitle: 'First Day of Week',
        setWeekStartDesc: 'Choose which day starts the calendar week',
        sunday: 'Sunday',
        monday: 'Monday',
        setNotifTitle: 'Notifications',
        setNotifDesc: 'Allow alerts for upcoming reminders',
        enableNotifBtn: 'Enable',
        setClearTitle: 'Clear All Data',
        setClearDesc: 'Delete all saved reminders, events, and settings',
        clearDataBtn: 'Clear Data',
        aboutTitle: 'About Ethiopian Calendar',
        aboutDesc: 'A modern, offline-ready Ethiopian Calendar application built for students, teachers, families, and businesses. Features the authentic 13-month calendar, accurate bidirectional date conversion, movable and fixed holidays, and personal event management.',
        addRemForDateBtn: '+ Add Reminder for this Date',
        confirmClear: 'Are you sure you want to delete all saved data?'
    }
};

const CULTURE_DATA = [
    {
        titleAm: '1. የኢትዮጵያ 13 ወራት እና ትርጉማቸው',
        titleEn: '1. The 13 Ethiopian Months & Meanings',
        bodyAm: 'ኢትዮጵያ "የ13 ወር ፀጋ" በመባል ትታወቃለች። ከመስከረም እስከ ነሐሴ ያሉት 12 ወራት እያንዳንዳቸው 30 ቀናት ሲኖሯቸው 13ኛዋ ወር ጳጉሜ በመደበኛ ዓመት 5 ቀን፣ በዘመነ ዮሐንስ (Leap Year) ደግሞ 6 ቀን ትሆናለች። ጳጉሜ ማለት በግሪክ "ኤፓጎሜኔ" (ተጨማሪ ቀናት) ማለት ነው።',
        bodyEn: 'Ethiopia is famous for its "13 Months of Sunshine." The first 12 months (Meskerem to Nehase) each have 30 days, while the 13th month, Pagume, has 5 days in regular years and 6 days in leap years.'
    },
    {
        titleAm: '2. የኢትዮጵያ የሰዓት አቆጣጠር',
        titleEn: '2. Ethiopian Traditional Time System',
        bodyAm: 'ኢትዮጵያ ከምድር ወገብ አቅራቢያ ስለምትገኝ ቀንና ሌሊቱ እኩል 12 ሰዓት ነው። አዲስ ቀን የሚጀምረው ፀሐይ ስትወጣ (ጠዋት 12:00 ሰዓት) ሲሆን ሌሊቱ ደግሞ ፀሐይ ስትጠልቅ (ምሽት 12:00 ሰዓት) ይጀምራል። ስለዚህ ከዓለም አቀፉ ሰዓት በ6 ሰዓት ልዩነት ይቆጠራል።',
        bodyEn: 'Located near the equator, Ethiopia experiences consistent 12-hour days and nights. The day begins at dawn (6:00 AM international time is 12:00 morning in Ethiopia), creating a 6-hour offset.'
    },
    {
        titleAm: '3. አራቱ ወቅቶች (Seasons)',
        titleEn: '3. The Four Ethiopian Seasons',
        bodyAm: '• መጸው (ጸደይ): ከመስከረም 26 እስከ ታኅሣሥ 25 - የአበባ እና የፍሬ ወቅት።\n• በጋ: ከታኅሣሥ 26 እስከ መጋቢት 25 - ደረቅ እና ፀሐያማ ወቅት።\n• ጸደይ (በልግ): ከመጋቢት 26 እስከ ሰኔ 25 - አነስተኛ ዝናብ የሚጥልበት ወቅት።\n• ክረምት: ከሰኔ 26 እስከ መስከረም 25 - ዋናው የዝናብ ወቅት።',
        bodyEn: '• Metsew (Spring): Meskerem 26 – Tahsas 25 (Harvest & flowers).\n• Bega (Dry Season): Tahsas 26 – Megabit 25 (Sunny & dry).\n• Tseday / Belg: Megabit 26 – Sene 25 (Short rains).\n• Kiremt (Rainy Season): Sene 26 – Meskerem 25 (Main rains).'
    },
    {
        titleAm: '4. የዘመን አቆጣጠር ታሪክ እና የ4ቱ ወንጌላውያን ዑደት',
        titleEn: '4. Calendar History & The Four Evangelists',
        bodyAm: 'የኢትዮጵያ ዘመን አቆጣጠር ከጥንታዊው የግብፅና የአሌክሳንድርያ ቀመር ጋር ተዛምዶ ያለው ሲሆን ከጎርጎርዮሳዊው አቆጣጠር ከመስከረም እስከ ታኅሣሥ በ7 ዓመት፣ ከጥር እስከ ጳጉሜ ደግሞ በ8 ዓመት ይለያል። እያንዳንዱ ዓመት በአራቱ ወንጌላውያን (ዘመነ ማቴዎስ፣ ማርቆስ፣ ሉቃስ፣ ዮሐንስ) ይሰየማል።',
        bodyEn: 'Rooted in the ancient Alexandrian calendar, the Ethiopian calendar trails the Gregorian calendar by 7 to 8 years. Years rotate in a 4-year cycle named after the Four Evangelists: Matthew, Mark, Luke, and John (leap year).'
    }
];

let appState = {
    prefs: StorageManager.getPrefs(),
    calYear: 2019,
    calMonth: 1,
    holidayFilter: 'all',
    selectedModalDate: null
};

document.addEventListener('DOMContentLoaded', () => {
    const today = EthCalendarEngine.getTodayEth();
    appState.calYear = today.year;
    appState.calMonth = today.month;

    applyTheme(appState.prefs.theme);
    populateDropdowns();
    bindEvents();
    refreshAllUI();
    registerServiceWorker();
});

function refreshAllUI() {
    applyTranslations();
    renderDashboard();
    renderMonthlyCalendar();
    renderHolidays();
    renderRemindersAndEvents();
    renderCulture();
    syncSettingsUI();
}

function applyTheme(theme) {
    document.body.classList.toggle('dark-mode', theme === 'dark');
}

function applyTranslations() {
    const lang = appState.prefs.lang;
    const dict = I18N[lang];
    document.documentElement.lang = lang;

    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (dict[key]) el.textContent = dict[key];
    });

    const langBtn = document.getElementById('langToggle');
    langBtn.textContent = lang === 'am' ? 'English' : 'አማርኛ';

    // Update month dropdowns in active language
    const monthSelectIds = ['calMonthSelect', 'convEthMonth', 'remMonth', 'evtMonth'];
    monthSelectIds.forEach(id => {
        const sel = document.getElementById(id);
        const currentVal = sel.value || 1;
        sel.innerHTML = EthCalendarEngine.MONTHS.map(m =>
            `<option value="${m.num}">${lang === 'am' ? m.am : m.en} (${m.num})</option>`
        ).join('');
        sel.value = currentVal;
    });
}

function populateDropdowns() {
    const today = EthCalendarEngine.getTodayEth();
    const nowGreg = new Date();

    // Converter defaults
    document.getElementById('convEthDay').value = today.day;
    document.getElementById('convEthYear').value = today.year;

    const gregSel = document.getElementById('convGregMonth');
    gregSel.innerHTML = EthCalendarEngine.GREG_MONTHS.map((name, idx) =>
        `<option value="${idx + 1}">${name}</option>`
    ).join('');
    gregSel.value = nowGreg.getMonth() + 1;
    document.getElementById('convGregDay').value = nowGreg.getDate();
    document.getElementById('convGregYear').value = nowGreg.getFullYear();

    // Holiday year & Reminder defaults
    document.getElementById('holidayYearInput').value = today.year;
    document.getElementById('remDay').value = today.day;
    document.getElementById('remYear').value = today.year;
    document.getElementById('evtDay').value = today.day;
    document.getElementById('evtYear').value = today.year;
}

function navigateTo(sectionId) {
    document.querySelectorAll('.page-section').forEach(s => s.classList.remove('active'));
    document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));

    document.getElementById(sectionId)?.classList.add('active');
    document.querySelector(`.nav-btn[data-target="${sectionId}"]`)?.classList.add('active');
    document.getElementById('mainNav').classList.remove('open');
}

function renderDashboard() {
    const lang = appState.prefs.lang;
    const todayEth = EthCalendarEngine.getTodayEth();
    const todayGreg = EthCalendarEngine.ethToGreg(todayEth.year, todayEth.month, todayEth.day);
    const weekdayIdx = EthCalendarEngine.getEthWeekdayIndex(todayEth.year, todayEth.month, todayEth.day);

    document.getElementById('dashEthWeekday').textContent =
        lang === 'am' ? EthCalendarEngine.WEEKDAYS[weekdayIdx].am : EthCalendarEngine.WEEKDAYS[weekdayIdx].en;
    document.getElementById('dashEthDate').textContent = EthCalendarEngine.formatEthDate(todayEth, lang);
    document.getElementById('dashGregDate').textContent =
        `Gregorian: ${EthCalendarEngine.formatGregDate(todayGreg)}`;

    // Check today's holidays
    const todayHolidays = HolidaysEngine.getHolidaysOnDate(todayEth.year, todayEth.month, todayEth.day);
    const banner = document.getElementById('dashTodayHoliday');
    if (todayHolidays.length > 0) {
        banner.textContent = '🎉 ' + todayHolidays.map(h => lang === 'am' ? h.nameAm : h.nameEn).join(' | ');
        banner.classList.remove('hidden');
    } else {
        banner.classList.add('hidden');
    }

    // Upcoming Holidays
    const todayJdn = EthCalendarEngine.ethToJdn(todayEth.year, todayEth.month, todayEth.day);
    const allHolidays = [
        ...HolidaysEngine.getHolidaysForYear(todayEth.year),
        ...HolidaysEngine.getHolidaysForYear(todayEth.year + 1)
    ];
    const upcomingHols = allHolidays.filter(h => h.jdn >= todayJdn).slice(0, 4);

    const holContainer = document.getElementById('dashUpcomingHolidays');
    holContainer.innerHTML = upcomingHols.map(h => `
        <div class="list-item">
            <div>
                <strong>${lang === 'am' ? h.nameAm : h.nameEn}</strong>
                <div style="font-size:0.85rem; color:var(--text-muted)">
                    ${EthCalendarEngine.formatEthDate(h.ethDate, lang)} (${EthCalendarEngine.formatGregDate(h.gregDate)})
                </div>
            </div>
        </div>
    `).join('');

    // Upcoming Reminders
    const upRems = RemindersManager.getUpcoming(4);
    const remContainer = document.getElementById('dashUpcomingReminders');
    if (upRems.length === 0) {
        remContainer.innerHTML = `<p style="color:var(--text-muted)">${I18N[lang].noItemsMsg}</p>`;
    } else {
        remContainer.innerHTML = upRems.map(r => `
            <div class="list-item">
                <div>
                    <strong>${escapeHtml(r.title)}</strong>
                    <div style="font-size:0.85rem; color:var(--text-muted)">
                        ${EthCalendarEngine.formatEthDate({ year: r.year, month: r.month, day: r.day }, lang)}
                    </div>
                </div>
            </div>
        `).join('');
    }
}

function renderMonthlyCalendar() {
    const lang = appState.prefs.lang;
    const year = appState.calYear;
    const month = appState.calMonth;
    const todayEth = EthCalendarEngine.getTodayEth();

    document.getElementById('calMonthSelect').value = month;
    document.getElementById('calYearInput').value = year;

    const daysInMonth = EthCalendarEngine.getEthMonthDays(year, month);
    const firstDayGreg = EthCalendarEngine.ethToGreg(year, month, 1);
    const lastDayGreg = EthCalendarEngine.ethToGreg(year, month, daysInMonth);

    document.getElementById('calGregRange').textContent =
        `${EthCalendarEngine.formatGregDate(firstDayGreg)} – ${EthCalendarEngine.formatGregDate(lastDayGreg)}`;
    document.getElementById('calLeapStatus').textContent =
        EthCalendarEngine.isEthLeapYear(year) ? I18N[lang].leapYearBadge : I18N[lang].normalYearBadge;

    // Weekday headers respecting user's first-day-of-week preference
    const weekStart = Number(appState.prefs.weekStart);
    const orderedWeekdays = [];
    for (let i = 0; i < 7; i++) {
        orderedWeekdays.push(EthCalendarEngine.WEEKDAYS[(weekStart + i) % 7]);
    }
    document.getElementById('calendarWeekdays').innerHTML = orderedWeekdays.map(w =>
        `<div class="weekday-cell">${lang === 'am' ? w.shortAm : w.shortEn}</div>`
    ).join('');

    // Grid calculation
    const firstWeekdayIdx = EthCalendarEngine.getEthWeekdayIndex(year, month, 1);
    const leadingEmpty = (firstWeekdayIdx - weekStart + 7) % 7;

    const yearHolidays = HolidaysEngine.getHolidaysForYear(year).filter(h => h.ethDate.month === month);
    const allItems = RemindersManager.getAll().filter(i => i.year === year && i.month === month);

    let html = '';
    for (let i = 0; i < leadingEmpty; i++) {
        html += `<div class="day-cell empty"></div>`;
    }

    for (let day = 1; day <= daysInMonth; day++) {
        const greg = EthCalendarEngine.ethToGreg(year, month, day);
        const isToday = (year === todayEth.year && month === todayEth.month && day === todayEth.day);
        const hasHoliday = yearHolidays.some(h => h.ethDate.day === day);
        const hasEvent = allItems.some(i => i.day === day);

        const classes = ['day-cell'];
        if (isToday) classes.push('today');
        if (hasHoliday) classes.push('holiday');

        html += `
            <div class="${classes.join(' ')}" onclick="openDateModal(${year}, ${month}, ${day})">
                <div style="display:flex; justify-content:space-between; align-items:center;">
                    <span class="eth-num">${day}</span>
                    <span class="cell-dots">
                        ${hasHoliday ? '<i class="dot holiday-dot"></i>' : ''}
                        ${hasEvent ? '<i class="dot event-dot"></i>' : ''}
                    </span>
                </div>
                <span class="greg-num">${greg.day}/${greg.month}</span>
            </div>
        `;
    }
    document.getElementById('calendarGrid').innerHTML = html;
}

function renderHolidays() {
    const lang = appState.prefs.lang;
    const year = parseInt(document.getElementById('holidayYearInput').value, 10) || EthCalendarEngine.getTodayEth().year;
    let list = HolidaysEngine.getHolidaysForYear(year);

    if (appState.holidayFilter === 'public') {
        list = list.filter(h => h.isPublic);
    } else if (appState.holidayFilter === 'orthodox') {
        list = list.filter(h => h.type === 'orthodox');
    } else if (appState.holidayFilter === 'islamic') {
        list = list.filter(h => h.type === 'islamic');
    }

    const container = document.getElementById('holidaysList');
    container.innerHTML = list.map(h => {
        const weekdayIdx = EthCalendarEngine.getWeekdayIndexFromJdn(h.jdn);
        const wdName = lang === 'am' ? EthCalendarEngine.WEEKDAYS[weekdayIdx].am : EthCalendarEngine.WEEKDAYS[weekdayIdx].en;
        const badgeText = h.isPublic ? I18N[lang].publicBadge : I18N[lang].religiousBadge;

        return `
            <div class="holiday-card ${h.isPublic ? 'public' : ''} ${h.type === 'islamic' ? 'islamic' : ''}">
                <span class="badge" style="margin-bottom:0.5rem; display:inline-block;">${badgeText}</span>
                <h4>${lang === 'am' ? h.nameAm : h.nameEn}</h4>
                <p style="font-weight:600; color:var(--eth-green); margin:0.3rem 0;">
                    ${wdName}፣ ${EthCalendarEngine.formatEthDate(h.ethDate, lang)}
                </p>
                <p style="font-size:0.85rem; color:var(--text-muted); margin-bottom:0.5rem;">
                    Gregorian: ${EthCalendarEngine.formatGregDate(h.gregDate)}
                </p>
                <p style="font-size:0.88rem;">${lang === 'am' ? h.descAm : h.descEn}</p>
            </div>
        `;
    }).join('');
}

function renderRemindersAndEvents() {
    const lang = appState.prefs.lang;
    const reminders = RemindersManager.getByType('reminder');
    const events = RemindersManager.getByType('event');

    const remList = document.getElementById('remindersList');
    remList.innerHTML = reminders.length === 0
        ? `<p style="color:var(--text-muted)">${I18N[lang].noItemsMsg}</p>`
        : reminders.map(r => `
            <div class="list-item">
                <div>
                    <span class="badge">${escapeHtml(r.category || 'Personal')}</span>
                    <h4 style="margin-top:0.3rem;">${escapeHtml(r.title)}</h4>
                    <small style="color:var(--text-muted)">
                        ${EthCalendarEngine.formatEthDate({ year: r.year, month: r.month, day: r.day }, lang)}
                    </small>
                    ${r.desc ? `<p style="font-size:0.88rem; margin-top:0.3rem;">${escapeHtml(r.desc)}</p>` : ''}
                </div>
                <div class="item-actions">
                    <button class="btn-sm" onclick="editReminder('${r.id}')">✎</button>
                    <button class="btn-sm" style="color:var(--eth-red)" onclick="deleteReminderItem('${r.id}')">🗑</button>
                </div>
            </div>
        `).join('');

    const evtList = document.getElementById('eventsList');
    evtList.innerHTML = events.length === 0
        ? `<p style="color:var(--text-muted)">${I18N[lang].noItemsMsg}</p>`
        : events.map(e => `
            <div class="list-item">
                <div>
                    <h4>${escapeHtml(e.title)}</h4>
                    <small style="color:var(--text-muted)">
                        ${EthCalendarEngine.formatEthDate({ year: e.year, month: e.month, day: e.day }, lang)}
                        ${e.location ? ` • 📍 ${escapeHtml(e.location)}` : ''}
                    </small>
                    ${e.desc ? `<p style="font-size:0.88rem; margin-top:0.3rem;">${escapeHtml(e.desc)}</p>` : ''}
                </div>
                <button class="btn-sm" style="color:var(--eth-red)" onclick="deleteReminderItem('${e.id}')">🗑</button>
            </div>
        `).join('');
}

function renderCulture() {
    const lang = appState.prefs.lang;
    document.getElementById('cultureContent').innerHTML = CULTURE_DATA.map(c => `
        <div class="card">
            <h3 style="color:var(--eth-green); margin-bottom:0.6rem;">
                ${lang === 'am' ? c.titleAm : c.titleEn}
            </h3>
            <p style="white-space:pre-line; font-size:0.95rem;">
                ${lang === 'am' ? c.bodyAm : c.bodyEn}
            </p>
        </div>
    `).join('');
}

function openDateModal(year, month, day) {
    const lang = appState.prefs.lang;
    appState.selectedModalDate = { year, month, day };

    const greg = EthCalendarEngine.ethToGreg(year, month, day);
    const wdIdx = EthCalendarEngine.getEthWeekdayIndex(year, month, day);
    const wdName = lang === 'am' ? EthCalendarEngine.WEEKDAYS[wdIdx].am : EthCalendarEngine.WEEKDAYS[wdIdx].en;

    document.getElementById('modalEthDate').textContent =
        `${wdName}፣ ${EthCalendarEngine.formatEthDate({ year, month, day }, lang)}`;
    document.getElementById('modalGregDate').textContent =
        `Gregorian: ${EthCalendarEngine.formatGregDate(greg)}`;

    const holidays = HolidaysEngine.getHolidaysOnDate(year, month, day);
    document.getElementById('modalHolidays').innerHTML = holidays.map(h => `
        <div class="result-box" style="border-left-color:var(--eth-red); margin-bottom:0.6rem;">
            🎉 ${lang === 'am' ? h.nameAm : h.nameEn}
            <p style="font-weight:400; font-size:0.85rem; margin-top:0.2rem;">
                ${lang === 'am' ? h.descAm : h.descEn}
            </p>
        </div>
    `).join('');

    const items = RemindersManager.getOnDate(year, month, day);
    document.getElementById('modalReminders').innerHTML = items.map(i => `
        <div class="list-item">
            <div>
                <strong>${escapeHtml(i.title)}</strong>
                ${i.desc ? `<p style="font-size:0.85rem;">${escapeHtml(i.desc)}</p>` : ''}
            </div>
        </div>
    `).join('');

    document.getElementById('dateModal').classList.remove('hidden');
}

function editReminder(id) {
    const item = RemindersManager.getAll().find(i => i.id === id);
    if (!item) return;

    document.getElementById('remId').value = item.id;
    document.getElementById('remTitle').value = item.title;
    document.getElementById('remMonth').value = item.month;
    document.getElementById('remDay').value = item.day;
    document.getElementById('remYear').value = item.year;
    document.getElementById('remCategory').value = item.category || 'Personal';
    document.getElementById('remDesc').value = item.desc || '';

    document.getElementById('reminderFormTitle').textContent = I18N[appState.prefs.lang].editReminderTitle;
    document.getElementById('cancelEditRemBtn').classList.remove('hidden');
}

function deleteReminderItem(id) {
    RemindersManager.deleteItem(id);
    refreshAllUI();
}

function syncSettingsUI() {
    document.getElementById('setLangSelect').value = appState.prefs.lang;
    document.getElementById('setThemeSelect').value = appState.prefs.theme;
    document.getElementById('setWeekStartSelect').value = String(appState.prefs.weekStart);
}

function bindEvents() {
    // Navigation buttons
    document.querySelectorAll('.nav-btn').forEach(btn => {
        btn.addEventListener('click', () => navigateTo(btn.dataset.target));
    });

    document.getElementById('mobileMenuBtn').addEventListener('click', () => {
        document.getElementById('mainNav').classList.toggle('open');
    });

    // Language & Theme toggles
    document.getElementById('langToggle').addEventListener('click', () => {
        appState.prefs.lang = appState.prefs.lang === 'am' ? 'en' : 'am';
        StorageManager.savePrefs(appState.prefs);
        refreshAllUI();
    });

    document.getElementById('themeToggle').addEventListener('click', () => {
        appState.prefs.theme = appState.prefs.theme === 'light' ? 'dark' : 'light';
        StorageManager.savePrefs(appState.prefs);
        applyTheme(appState.prefs.theme);
        syncSettingsUI();
    });

    // Calendar navigation
    document.getElementById('prevMonthBtn').addEventListener('click', () => {
        if (appState.calMonth === 1) {
            appState.calMonth = 13;
            appState.calYear -= 1;
        } else {
            appState.calMonth -= 1;
        }
        renderMonthlyCalendar();
    });

    document.getElementById('nextMonthBtn').addEventListener('click', () => {
        if (appState.calMonth === 13) {
            appState.calMonth = 1;
            appState.calYear += 1;
        } else {
            appState.calMonth += 1;
        }
        renderMonthlyCalendar();
    });

    document.getElementById('prevYearBtn').addEventListener('click', () => {
        appState.calYear -= 1;
        renderMonthlyCalendar();
    });

    document.getElementById('nextYearBtn').addEventListener('click', () => {
        appState.calYear += 1;
        renderMonthlyCalendar();
    });

    document.getElementById('calMonthSelect').addEventListener('change', (e) => {
        appState.calMonth = parseInt(e.target.value, 10);
        renderMonthlyCalendar();
    });

    document.getElementById('calYearInput').addEventListener('change', (e) => {
        const y = parseInt(e.target.value, 10);
        if (y >= 1800 && y <= 2500) {
            appState.calYear = y;
            renderMonthlyCalendar();
        }
    });

    document.getElementById('todayCalBtn').addEventListener('click', () => {
        const today = EthCalendarEngine.getTodayEth();
        appState.calYear = today.year;
        appState.calMonth = today.month;
        renderMonthlyCalendar();
    });

    // Date Converter Forms
    document.getElementById('ethToGregForm').addEventListener('submit', (e) => {
        e.preventDefault();
        const lang = appState.prefs.lang;
        const m = parseInt(document.getElementById('convEthMonth').value, 10);
        const d = parseInt(document.getElementById('convEthDay').value, 10);
        const y = parseInt(document.getElementById('convEthYear').value, 10);
        const resBox = document.getElementById('ethToGregResult');

        const greg = EthCalendarEngine.ethToGreg(y, m, d);
        resBox.classList.remove('hidden');
        if (!greg) {
            resBox.textContent = I18N[lang].invalidDateMsg;
            resBox.style.borderLeftColor = 'var(--eth-red)';
            return;
        }
        const wdIdx = EthCalendarEngine.getEthWeekdayIndex(y, m, d);
        const wd = lang === 'am' ? EthCalendarEngine.WEEKDAYS[wdIdx].am : EthCalendarEngine.WEEKDAYS[wdIdx].en;
        resBox.style.borderLeftColor = 'var(--eth-green)';
        resBox.textContent = `${wd} — ${EthCalendarEngine.formatGregDate(greg)}`;
    });

    document.getElementById('gregToEthForm').addEventListener('submit', (e) => {
        e.preventDefault();
        const lang = appState.prefs.lang;
        const m = parseInt(document.getElementById('convGregMonth').value, 10);
        const d = parseInt(document.getElementById('convGregDay').value, 10);
        const y = parseInt(document.getElementById('convGregYear').value, 10);
        const resBox = document.getElementById('gregToEthResult');

        const eth = EthCalendarEngine.gregToEth(y, m, d);
        resBox.classList.remove('hidden');
        if (!eth) {
            resBox.textContent = I18N[lang].invalidDateMsg;
            resBox.style.borderLeftColor = 'var(--eth-red)';
            return;
        }
        const wdIdx = EthCalendarEngine.getEthWeekdayIndex(eth.year, eth.month, eth.day);
        const wd = lang === 'am' ? EthCalendarEngine.WEEKDAYS[wdIdx].am : EthCalendarEngine.WEEKDAYS[wdIdx].en;
        resBox.style.borderLeftColor = 'var(--eth-green)';
        resBox.textContent = `${wd}፣ ${EthCalendarEngine.formatEthDate(eth, lang)}`;
    });

    // Holidays Year & Filters
    document.getElementById('holidayYearInput').addEventListener('change', renderHolidays);
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            appState.holidayFilter = btn.dataset.filter;
            renderHolidays();
        });
    });

    // Reminder Form
    document.getElementById('reminderForm').addEventListener('submit', (e) => {
        e.preventDefault();
        try {
            RemindersManager.saveItem({
                id: document.getElementById('remId').value || null,
                type: 'reminder',
                title: document.getElementById('remTitle').value.trim(),
                month: parseInt(document.getElementById('remMonth').value, 10),
                day: parseInt(document.getElementById('remDay').value, 10),
                year: parseInt(document.getElementById('remYear').value, 10),
                category: document.getElementById('remCategory').value,
                desc: document.getElementById('remDesc').value.trim()
            });
            resetReminderForm();
            refreshAllUI();
        } catch (err) {
            alert(I18N[appState.prefs.lang].invalidDateMsg);
        }
    });

    document.getElementById('cancelEditRemBtn').addEventListener('click', resetReminderForm);

    // Event Form
    document.getElementById('eventForm').addEventListener('submit', (e) => {
        e.preventDefault();
        try {
            RemindersManager.saveItem({
                type: 'event',
                title: document.getElementById('evtTitle').value.trim(),
                month: parseInt(document.getElementById('evtMonth').value, 10),
                day: parseInt(document.getElementById('evtDay').value, 10),
                year: parseInt(document.getElementById('evtYear').value, 10),
                location: document.getElementById('evtLocation').value.trim(),
                desc: document.getElementById('evtDesc').value.trim()
            });
            e.target.reset();
            populateDropdowns();
            refreshAllUI();
        } catch (err) {
            alert(I18N[appState.prefs.lang].invalidDateMsg);
        }
    });

    // Modal controls
    document.getElementById('closeModalBtn').addEventListener('click', () => {
        document.getElementById('dateModal').classList.add('hidden');
    });

    document.getElementById('modalAddRemBtn').addEventListener('click', () => {
        document.getElementById('dateModal').classList.add('hidden');
        if (appState.selectedModalDate) {
            document.getElementById('remMonth').value = appState.selectedModalDate.month;
            document.getElementById('remDay').value = appState.selectedModalDate.day;
            document.getElementById('remYear').value = appState.selectedModalDate.year;
        }
        navigateTo('reminders');
    });

    // Settings
    document.getElementById('setLangSelect').addEventListener('change', (e) => {
        appState.prefs.lang = e.target.value;
        StorageManager.savePrefs(appState.prefs);
        refreshAllUI();
    });

    document.getElementById('setThemeSelect').addEventListener('change', (e) => {
        appState.prefs.theme = e.target.value;
        StorageManager.savePrefs(appState.prefs);
        applyTheme(appState.prefs.theme);
    });

    document.getElementById('setWeekStartSelect').addEventListener('change', (e) => {
        appState.prefs.weekStart = parseInt(e.target.value, 10);
        StorageManager.savePrefs(appState.prefs);
        renderMonthlyCalendar();
    });

    document.getElementById('enableNotifBtn').addEventListener('click', () => {
        if ('Notification' in window) {
            Notification.requestPermission();
        }
    });

    document.getElementById('clearDataBtn').addEventListener('click', () => {
        if (confirm(I18N[appState.prefs.lang].confirmClear)) {
            StorageManager.clearAll();
            appState.prefs = StorageManager.getPrefs();
            applyTheme(appState.prefs.theme);
            refreshAllUI();
        }
    });
}

function resetReminderForm() {
    document.getElementById('reminderForm').reset();
    document.getElementById('remId').value = '';
    document.getElementById('reminderFormTitle').textContent = I18N[appState.prefs.lang].addReminderTitle;
    document.getElementById('cancelEditRemBtn').classList.add('hidden');
    populateDropdowns();
}

function escapeHtml(str) {
    const div = document.createElement('div');
    div.textContent = str;
    return div.innerHTML;
}

function registerServiceWorker() {
    if ('serviceWorker' in navigator) {
        navigator.serviceWorker.register('./service-worker.js').catch(() => {});
    }
}