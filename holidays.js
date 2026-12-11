/**
 * holidays.js
 * Calculates fixed Ethiopian holidays, movable Ethiopian Orthodox holidays (Bahire Hasab),
 * and Islamic holidays (with support for user moon-sighting adjustments).
 */
const HolidaysEngine = (() => {
    /**
     * Calculates Nineveh Fast (ጾመ ነነዌ) JDN for an Ethiopian Year using Bahire Hasab.
     * From Nineveh Fast, all movable Orthodox feasts are derived by fixed day offsets:
     * - Great Lent (ዓብይ ጾም): +14 days
     * - Hosanna (ሆሳዕና): +62 days
     * - Good Friday (ስቅለት): +67 days
     * - Easter (ትንሣኤ): +69 days
     * - Ascension (ርክበ ካህናት / ዕርገት): +93 days (Rkbe Kahnat +93, Erget +108)
     * - Pentecost (ጰራቅሊጦስ): +118 days
     */
    function getNinevehJdn(ethYear) {
        // Evangelist & Wenber calculation
        const ameteAlem = 5500 + ethYear;
        const wenber = (ameteAlem % 19 === 0) ? 18 : (ameteAlem % 19) - 1;
        const metqi = (wenber * 19) % 30;
        // If Metqi > 14, Beale Metqi is in Meskerem (month 1); else in Tikimt (month 2)
        const metqiMonth = metqi > 14 ? 1 : 2;
        const metqiDay = metqi === 0 ? 30 : metqi;

        const metqiJdn = EthCalendarEngine.ethToJdn(ethYear, metqiMonth, metqiDay);
        // Weekday: 0=Sun, 1=Mon, 2=Tue, 3=Wed, 4=Thu, 5=Fri, 6=Sat
        const weekday = EthCalendarEngine.getWeekdayIndexFromJdn(metqiJdn);

        // Tewsak mapping based on weekday of Beale Metqi
        // Sat(6)->8, Sun(0)->7, Mon(1)->6, Tue(2)->5, Wed(3)->4, Thu(4)->3, Fri(5)->2
        const tewsakMap = { 6: 8, 0: 7, 1: 6, 2: 5, 3: 4, 4: 3, 5: 2 };
        const tewsak = tewsakMap[weekday];

        let mebajaHamer = metqiDay + tewsak;
        let ninevehMonth = metqiMonth === 1 ? 5 : 6; // Tir (5) or Yekatit (6)
        if (mebajaHamer > 30) {
            mebajaHamer -= 30;
            ninevehMonth += 1;
        }
        return EthCalendarEngine.ethToJdn(ethYear, ninevehMonth, mebajaHamer);
    }

    /**
     * Approximate Islamic holidays in Gregorian/Ethiopian years using Hijri civil epoch conversion,
     * overrideable by official moon-sighting adjustments saved in LocalStorage.
     */
    function getIslamicHolidaysForEthYear(ethYear) {
        const results = [];
        const startJdn = EthCalendarEngine.ethToJdn(ethYear, 1, 1);
        const endJdn = EthCalendarEngine.ethToJdn(ethYear, 13, EthCalendarEngine.getEthMonthDays(ethYear, 13));

        // Hijri epoch JDN = 1948440 (July 16, 622 CE Julian)
        const approxHijriYear = Math.floor((startJdn - 1948440) / 354.367) + 1;

        const targets = [
            {
                id: 'eid_fitr',
                hMonth: 10, hDay: 1,
                nameAm: 'ኢድ አል ፈጥር', nameEn: 'Eid al-Fitr',
                descAm: 'የታላቁ የረመዳን ጾም መፍቻ ታላቅ የእስልምና በዓል። (በጨረቃ መታየት ሊለያይ ይችላል)',
                descEn: 'Festival of Breaking the Fast marking the end of Ramadan. (Subject to moon sighting)'
            },
            {
                id: 'eid_adha',
                hMonth: 12, hDay: 10,
                nameAm: 'ኢድ አል አድሃ (አረፋ)', nameEn: 'Eid al-Adha',
                descAm: 'የመስዋዕት እና የሐጅ ጉዞ ማጠናቀቂያ ታላቅ የእስልምና በዓል። (በጨረቃ መታየት ሊለያይ ይችላል)',
                descEn: 'Festival of Sacrifice honoring Prophet Ibrahim’s devotion. (Subject to moon sighting)'
            }
        ];

        for (let hy = approxHijriYear - 1; hy <= approxHijriYear + 1; hy++) {
            targets.forEach(t => {
                // Tabular Hijri to JDN
                const jdn = Math.floor((11 * hy + 3) / 30) + 354 * hy + 30 * t.hMonth -
                            Math.floor((t.hMonth - 1) / 2) + t.hDay + 1948440 - 385;
                if (jdn >= startJdn && jdn <= endJdn) {
                    const ethDate = EthCalendarEngine.jdnToEth(jdn);
                    results.push({
                        id: `${t.id}_${ethYear}`,
                        ethDate,
                        type: 'islamic',
                        isPublic: true,
                        nameAm: t.nameAm,
                        nameEn: t.nameEn,
                        descAm: t.descAm,
                        descEn: t.descEn
                    });
                }
            });
        }
        return results;
    }

    function getHolidaysForYear(ethYear) {
        const customOverrides = StorageManager.getCustomHolidays();

        // 1. Fixed Ethiopian Holidays
        const fixed = [
            {
                id: 'enkutatash',
                month: 1, day: 1, type: 'public', isPublic: true,
                nameAm: 'እንቁጣጣሽ (የኢትዮጵያ አዲስ ዓመት)', nameEn: 'Enkutatash (Ethiopian New Year)',
                descAm: 'የኢትዮጵያ አዲስ ዓመት መጀመሪያ እና የክረምት ወቅት ማብቂያ ብሔራዊ በዓል።',
                descEn: 'Ethiopian New Year celebrating the end of the rainy season and spring renewal.'
            },
            {
                id: 'meskel',
                month: 1, day: 17, type: 'orthodox', isPublic: true,
                nameAm: 'በዓለ መስቀል', nameEn: 'Meskel (Finding of the True Cross)',
                descAm: 'ንግሥት እሌኒ የክርስቶስን መስቀል ያገኘችበት ቀን በደመራ የሚከበር ታላቅ በዓል።',
                descEn: 'Commemorates the discovery of the True Cross by Empress Helena, celebrated with Demera bonfires.'
            },
            {
                id: 'genna',
                // Genna is Tahsas 29, except in Ethiopian leap years (year % 4 === 3) when it falls on Tahsas 28 (Jan 7)
                month: 4, day: EthCalendarEngine.isEthLeapYear(ethYear) ? 28 : 29, type: 'orthodox', isPublic: true,
                nameAm: 'ገና (የኢየሱስ ክርስቶስ ልደት)', nameEn: 'Genna (Ethiopian Christmas)',
                descAm: 'የጌታችን የኢየሱስ ክርስቶስ የልደት በዓል በኢትዮጵያ ኦርቶዶክስ ተዋሕዶ ቤተክርስቲያን።',
                descEn: 'Ethiopian Orthodox celebration of the birth of Jesus Christ.'
            },
            {
                id: 'timket',
                month: 5, day: 11, type: 'orthodox', isPublic: true,
                nameAm: 'ጥምቀት', nameEn: 'Timket (Epiphany)',
                descAm: 'ኢየሱስ ክርስቶስ በዮርዳኖስ ወንዝ መጠመቁን የሚያስታውስ በታቦት አጀብ የሚከበር ታላቅ በዓል።',
                descEn: 'Celebrates the baptism of Jesus in the Jordan River with colorful Tabot processions.'
            },
            {
                id: 'adwa',
                month: 6, day: 23, type: 'public', isPublic: true,
                nameAm: 'የአድዋ ድል በዓል', nameEn: 'Adwa Victory Day',
                descAm: 'ኢትዮጵያውያን በ1888 ዓ.ም. የጣሊያንን ወራሪ ጦር አድዋ ላይ ድል ያደረጉበት የጥቁር ሕዝቦች ኩራት ቀን።',
                descEn: 'Commemorates Ethiopia’s historic 1896 victory over Italian colonial forces at the Battle of Adwa.'
            },
            {
                id: 'labour',
                month: 8, day: 23, type: 'public', isPublic: true,
                nameAm: 'የዓለም የሠራተኞች ቀን', nameEn: 'International Labour Day',
                descAm: 'የሠራተኞች መብት እና ክብር የሚታሰብበት ዓለም አቀፍ ብሔራዊ በዓል።',
                descEn: 'National holiday honoring workers and labor rights.'
            },
            {
                id: 'patriots',
                month: 8, day: 27, type: 'public', isPublic: true,
                nameAm: 'የአርበኞች ቀን', nameEn: 'Patriots’ Victory Day',
                descAm: 'የኢትዮጵያ አርበኞች የፋሺስት ጣሊያንን ወረራ ድል አድርገው ነፃነት ያወጁበት ታሪካዊ ቀን።',
                descEn: 'Honors Ethiopian patriots who fought against Italian occupation and restored independence in 1941.'
            }
        ].map(h => ({
            ...h,
            ethDate: { year: ethYear, month: h.month, day: h.day }
        }));

        // 2. Movable Orthodox Holidays
        const ninevehJdn = getNinevehJdn(ethYear);
        const movableSpecs = [
            {
                id: 'nineveh', offset: 0, isPublic: false,
                nameAm: 'ጾመ ነነዌ', nameEn: 'Nineveh Fast (Tsome Nenewe)',
                descAm: 'የነነዌ ሰዎች በጾምና በጸሎት ከጥፋት የዳኑበትን ታሪክ የሚያስታውስ የ3 ቀን ጾም መጀመሪያ።',
                descEn: 'Three-day fast commemorating the repentance of the people of Nineveh.'
            },
            {
                id: 'abiy_tsom', offset: 14, isPublic: false,
                nameAm: 'ዓብይ ጾም', nameEn: 'Great Lent (Abiy Tsom)',
                descAm: 'ጌታችን ኢየሱስ ክርስቶስ 40 ቀንና 40 ሌሊት መጾሙን የሚያስታውስ የ55 ቀናት ታላቅ ጾም መግቢያ።',
                descEn: 'Beginning of the 55-day Great Lent fast leading up to Easter.'
            },
            {
                id: 'hosanna', offset: 62, isPublic: false,
                nameAm: 'ሆሳዕና', nameEn: 'Hosanna (Palm Sunday)',
                descAm: 'ኢየሱስ ክርስቶስ በአህያ ውርንጭላ ተቀምጦ ወደ ኢየሩሳሌም መግባቱ የሚታሰብበት በዓል።',
                descEn: 'Commemorates Jesus’s triumphal entry into Jerusalem.'
            },
            {
                id: 'siklet', offset: 67, isPublic: true,
                nameAm: 'ስቅለት', nameEn: 'Good Friday (Siklet)',
                descAm: 'ኢየሱስ ክርስቶስ ለዓለም ቤዛ ሆኖ በመስቀል ላይ መሰቀሉ የሚታሰብበት የሐዘንና የስግደት ቀን።',
                descEn: 'Commemorates the crucifixion of Jesus Christ.'
            },
            {
                id: 'fasika', offset: 69, isPublic: true,
                nameAm: 'ትንሣኤ (ፋሲካ)', nameEn: 'Easter (Fasika)',
                descAm: 'ኢየሱስ ክርስቶስ ሞትን ድል አድርጎ የተነሣበት ታላቅ የክርስትና በዓል።',
                descEn: 'Celebrates the resurrection of Jesus Christ after 55 days of fasting.'
            },
            {
                id: 'rkbe_kahnat', offset: 93, isPublic: false,
                nameAm: 'ርክበ ካህናት', nameEn: 'Rkbe Kahnat',
                descAm: 'ከትንሣኤ በኋላ በ24ኛው ቀን ሐዋርያት ለጉባኤ የተሰበሰቡበት ዕለት።',
                descEn: 'Gathering of the Apostles 24 days after Easter.'
            },
            {
                id: 'erget', offset: 108, isPublic: false,
                nameAm: 'ዕርገት', nameEn: 'Ascension (Erget)',
                descAm: 'ኢየሱስ ክርስቶስ ከትንሣኤው በኋላ በ40ኛው ቀን ወደ ሰማይ ማረጉ የሚከበርበት በዓል።',
                descEn: 'Commemorates the Ascension of Jesus into heaven 40 days after Easter.'
            },
            {
                id: 'peraklitos', offset: 118, isPublic: false,
                nameAm: 'ጰራቅሊጦስ', nameEn: 'Pentecost (Peraklitos)',
                descAm: 'መንፈስ ቅዱስ ለሐዋርያት በጽርሐ ጽዮን የወረደበት 50ኛው ቀን።',
                descEn: 'Commemorates the descent of the Holy Spirit upon the Apostles 50 days after Easter.'
            }
        ];

        const movable = movableSpecs.map(m => ({
            id: m.id,
            ethDate: EthCalendarEngine.jdnToEth(ninevehJdn + m.offset),
            type: 'orthodox',
            isPublic: m.isPublic,
            nameAm: m.nameAm,
            nameEn: m.nameEn,
            descAm: m.descAm,
            descEn: m.descEn
        }));

        // 3. Islamic Holidays
        const islamic = getIslamicHolidaysForEthYear(ethYear);

        // Combine and apply any user-adjusted dates
        const all = [...fixed, ...movable, ...islamic].map(h => {
            const overrideKey = `${h.id}_${ethYear}`;
            if (customOverrides[overrideKey]) {
                h.ethDate = customOverrides[overrideKey];
            }
            h.gregDate = EthCalendarEngine.ethToGreg(h.ethDate.year, h.ethDate.month, h.ethDate.day);
            h.jdn = EthCalendarEngine.ethToJdn(h.ethDate.year, h.ethDate.month, h.ethDate.day);
            return h;
        });

        return all.sort((a, b) => a.jdn - b.jdn);
    }

    function getHolidaysOnDate(ethYear, ethMonth, ethDay) {
        return getHolidaysForYear(ethYear).filter(
            h => h.ethDate.month === ethMonth && h.ethDate.day === ethDay
        );
    }

    function updateHolidayDate(holidayId, ethYear, newEthDate) {
        const overrides = StorageManager.getCustomHolidays();
        overrides[`${holidayId}_${ethYear}`] = newEthDate;
        StorageManager.saveCustomHolidays(overrides);
    }

    return {
        getHolidaysForYear,
        getHolidaysOnDate,
        updateHolidayDate
    };
})();