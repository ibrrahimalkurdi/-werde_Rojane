const db = window.supabaseClient;
let messaging;
try {
    // If you plan to use Firebase Cloud Messaging later, you can still use it,
    // but for now we remove the Firebase dependency.
    console.log("Push notifications not fully implemented yet");
} catch(e) {}

const DEFAULT_IMG = "https://via.placeholder.com/300x450/cccccc/000000?text=No+Image";

const translations = {
    'badini': {
        app_name: "پڕۆژێ ئیسلام", search_place: "لێگەریان...", all: "هەمی", fav: "دڵخواز ❤️", quran: "قورئان", aqida: "عەقیدە", hadith: "فەرموودە", history: "مێژوو", city_filter: "باژێڕ",
        cart_title: "سەبەتە", price: "نرخ", discount: "داشکاندن", total: "کۆیێ گشتی", checkout: "تەمامکرنا داواکاریێ",
        guest_title: "تکایە وەرە ژوور", guest_desc: "بۆ دیتنا داواکاری و زانیاریێن خۆ، پێدڤیە بچیە ژوور.",
        login_btn: "چوونە ژوور / تۆمارکرن", login: "چوونە ژوور", create: "دروستکرن", no_account: "تە هەژمار نینە؟", new_account: "هەژمارا نوێ", register_btn: "تۆمارکرن", have_account: "تە هەژمار هەیە؟",
        personal_info: "زانیاریێن کەسی", name: "ناڤ", phone: "مۆبایل", address: "ناونیشان", save: "پاشەکەوتکرن",
        my_orders: "داواکاری و مێژوو", logout: "دەرکەڤتن ژ هەژمارێ",
        pages: "لاپەڕ", investigation: "تەحقیق", paper: "جورێ کاغەزێ", volumes: "ژمارا بەرگان", summary: "پوختە", preview: "چاڤخشاندن", add_to_cart: "زیادکرن", view: "ببینە", related: "پەرتووکێن هەڤشێوە", points: "خاڵ",
        wait: "چاەڕێکردن", approved: "وەرگرتن (ئەدمین)", delivered: "گەهشت (تەمام)", canceled: "هاتە هەلوەشاندن", empty_cart: "سەبەتە یا بەتاڵە", sent_msg: "داواکاری هاتە هنارتن ✅",
        lang_val: "کوردی", req_title: "کتێبەکەت نەدۆزیەوە؟", req_desc: "ناڤێ پەرتووکێ بنڤیسە، ئەم دێ بۆ تە دابین کەین.", send: "هنارتن",
        req_sent: "داواکارییا پەرتووکێ گەهشت 📥", 
        confirm_btn: "وەرگرتن (پشتڕاستکرن)", enter_code: "کۆدی بنڤیسە", code_desc: "کۆدێ د ئاگەهداریان دا بۆ تە هاتی بنڤیسە.",
        wrong_code: "کۆد شاشە! ❌", code_success: "داواکاری گەهشت! سوپاس 💙", coupon_applied: "پیرۆزە! داشکاندن (%PCT%٪) چالاک بوو ✅", libraries: "پەرتووکخانە", discount_filter: "داشکاندن 🔥",
        map_modal_title: "دیارکرنا جهی ل سەر نەخشەی", map_search_placeholder: "ل جهەکێ بگەڕێ... (نموونە: نەخۆشخانا دهۆک)",
        map_hint: "نیشانەیا سۆر بگرە و ببە سەر جهێ خۆ یان کلیک ل سەر نەخشەی بکە", map_confirm: "هەڵبژاردنی ئەم شوێنە ✅",
        map_summary_title: "زانیاریێن شوێن", map_label_city: "باژێڕ / دەڤەر", map_label_address: "ناڤنیشان", map_label_landmark: "نیشانەک",
        map_label_coords: "کۆردینات (GPS)", map_reverse: "ناڤنیشانا نەخشەی (خۆکار)", map_loading_address: "بارکرنا ناڤنیشانێ...",
        map_preview_title: "پێشبینینا نەخشەی", map_open_google: "ڤەکرنا ل Google Maps", map_pick_btn: "دەستنیشانکرنا جهی ب نەخشەی",
        map_city_auto: "باژێڕ بەپێی نەخشەی هاتە دیارکرن",
        order_delivery_block: "ناڤنیشانا گەهاندنێ",
        order_coords_label: "کۆردینات",
        login_phone_invalid: "ژمارا مۆبایلێ دڤێت 11 ژمارە بیت و بە 07 دەست پێ بکەت",
        login_db_error: "پەیوەندی بە سێرڤەر نەهاتە. ئینتەرنێت یان ڕێکخستنەکانی داتابەیس پشکنە.",
        login_no_account_confirm: "ئەڤ ژمارە نینە. تە دڤێت هەژمارەکا نوێ دروست بکەی؟"
    },
    'sorani': {
        app_name: "پڕۆژەی ئیسلام", search_place: "گەڕان...", all: "هەموو", fav: "دڵخواز ❤️", quran: "قورئان", aqida: "عەقیدە", hadith: "فەرموودە", history: "مێژوو", city_filter: "شار",
        cart_title: "سەبەتە", price: "نرخ", discount: "داشکاندن", total: "کۆی گشتی", checkout: "تەواوکردنی داواکاری",
        guest_title: "تکایە وەرە ژوورەوە", guest_desc: "بۆ بینینی داواکاری و زانیارییەکانت، پێویستە بچیتە ژوورەوە.",
        login_btn: "چوونە ژوور / تۆمارکردن", login: "چوونە ژوور", create: "دروستکردن", no_account: "هەژمارت نییە؟", new_account: "هەژماری نوێ", register_btn: "تۆمارکردن", have_account: "هەژمارت هەیە؟",
        personal_info: "زانیاری کەسی", name: "ناو", phone: "مۆبایل", address: "ناونیشان", save: "پاشەکەوتکردن",
        my_orders: "داواکاری و مێژوو", logout: "دەرچوون",
        pages: "لاپەڕە", investigation: "تەحقیق", paper: "جۆری کاغەز", volumes: "ژمارەی بەرگ", summary: "پوختە", preview: "پێداچوونەوە", add_to_cart: "زیادکردن", view: "بینین", related: "پەرتووکە هاوشێوەکان", points: "خاڵ",
        wait: "چاەڕێکردن", approved: "وەرگیرا (ئەدمین)", delivered: "گەیشت (تەواو)", canceled: "هەڵوەشێنرایەوە", empty_cart: "سەبەتە بەتاڵە", sent_msg: "داواکاری نێردرا ✅",
        lang_val: "کوردی", req_title: "کتێبەکەت نەدۆزیەوە؟", req_desc: "ناوی کتێبەکە بنووسە، بۆتی دابین دەکەین.", send: "ناردن",
        req_sent: "داواکاری کتێب گەیشت 📥",
        confirm_btn: "وەرگرتن (پشتڕاستکردن)", enter_code: "کۆد بنووسە", code_desc: "ئەو کۆدەی لە ئاگادارکردنەوە هاتوو بنووسە.",
        wrong_code: "کۆد هەڵەیە! ❌", code_success: "داواکاری گەیشت! سوپاس 💙", coupon_applied: "پیرۆزە! داشکاندن (%PCT%٪) چالاک بوو ✅", libraries: "پەرتووکخانە", discount_filter: "داشکاندن 🔥",
        map_modal_title: "دیاریکردنی شوێن لەسەر نەخشە", map_search_placeholder: "لە شوێنێک بگەڕێ... (نموونە: نەخۆشخانەی دهۆک)",
        map_hint: "نیشانەی سوور ڕابکێشە یان کلیک لەسەر نەخشەکە بکە", map_confirm: "دڵنیاکردنەوەی ئەم شوێنە ✅",
        map_summary_title: "زانیاری شوێن", map_label_city: "شار / دەڤەر", map_label_address: "ناونیشان", map_label_landmark: "نیشانە",
        map_label_coords: "کۆردینات (GPS)", map_reverse: "ناونیشانی نەخشە (خۆکار)", map_loading_address: "بارکردنی ناونیشان...",
        map_preview_title: "پێشبینینی نەخشە", map_open_google: "کردنەوە لە Google Maps", map_pick_btn: "دیاریکردنی شوێن لەسەر نەخشە",
        map_city_auto: "شار بەپێی نەخشە دیاریکرا",
        order_delivery_block: "ناونیشانی گەیاندن",
        order_coords_label: "کۆردینات",
        login_phone_invalid: "ژمارەی مۆبایل دەبێت 11 ژمارە بێت و بە 07 دەست پێ بکات",
        login_db_error: "پەیوەندی بە سێرڤەر شکستی هێنا. ئینتەرنێت یان داتابەیس پشکنە.",
        login_no_account_confirm: "ئەم ژمارەیە تۆمار نەکراوە. دەتەوێت هەژماری نوێ دروست بکەیت؟"
    },
    'arabic': {
        app_name: "مشروع الإسلام", search_place: "بحث...", all: "الكل", fav: "المفضلة ❤️", quran: "قرآن", aqida: "عقيدة", hadith: "حديث", history: "تاريخ", city_filter: "المدينة",
        cart_title: "السلة", price: "السعر", discount: "الخصم", total: "المجموع الكلي", checkout: "إتمام الطلب",
        guest_title: "يرجى تسجيل الدخول", guest_desc: "لمشاهدة طلباتك ومعلوماتك، يجب عليك تسجيل الدخول.",
        login_btn: "دخول / تسجيل", login: "دخول", create: "إنشاء", no_account: "ليس لديك حساب؟", new_account: "حساب جديد", register_btn: "تسجيل", have_account: "لديك حساب؟",
        personal_info: "المعلومات الشخصية", name: "الاسم", phone: "الهاتف", address: "العنوان", save: "حفظ",
        my_orders: "الطلبات والسجل", logout: "تسجيل الخروج",
        pages: "صفحات", investigation: "التحقيق", paper: "نوع الورق", volumes: "عدد المجلدات", summary: "ملخص", preview: "معاينة", add_to_cart: "إضافة", view: "عرض", related: "كتب مشابهة", points: "نقطة",
        wait: "قيد الانتظار", approved: "تم القبول", delivered: "تم التوصيل", canceled: "ملغي", empty_cart: "السلة فارغة", sent_msg: "تم إرسال الطلب ✅",
        lang_val: "العربية", req_title: "لم تجد كتابك؟", req_desc: "اكتب اسم الكتاب وسنوفره لك.", send: "إرسال",
        req_sent: "تم استلام طلب الكتاب 📥",
        confirm_btn: "استلام (تأكيد)", enter_code: "أدخل الرمز", code_desc: "أدخل الرمز الذي وصلك في الإشعارات.",
        wrong_code: "الرمز خاطئ! ❌", code_success: "تم تسليم الطلب! شكراً 💙", coupon_applied: "تم تفعيل خصم %PCT%٪ ✅", libraries: "المكتبات", discount_filter: "خصومات 🔥",
        map_modal_title: "تحديد الموقع على الخريطة", map_search_placeholder: "ابحث عن مكان (مثال: مستشفى دهوك)",
        map_hint: "اسحب العلامة الحمراء أو انقر على الخريطة لتحديد موقعك", map_confirm: "تأكيد هذا الموقع ✅",
        map_summary_title: "ملخص عنوان التوصيل", map_label_city: "المدينة / المنطقة", map_label_address: "العنوان التفصيلي", map_label_landmark: "معلم قريب",
        map_label_coords: "الإحداثيات (GPS)", map_reverse: "وصف الموقع من الخريطة", map_loading_address: "جاري جلب العنوان...",
        map_preview_title: "معاينة الموقع على الخريطة", map_open_google: "فتح في Google Maps", map_pick_btn: "تحديد الموقع على الخريطة",
        map_city_auto: "تم ضبط المدينة تلقائياً حسب الموقع",
        order_delivery_block: "عنوان التوصيل",
        order_coords_label: "الإحداثيات",
        login_phone_invalid: "رقم الموبايل يجب أن يبدأ بـ 07 ويتكون من 11 رقماً",
        login_db_error: "تعذر الاتصال بالخادم. تحقق من الإنترنت أو من صلاحيات جدول المستخدمين في Supabase.",
        login_no_account_confirm: "هذا الرقم غير مسجّل. هل تريد إنشاء حساب جديد؟"
    }
};

/** Iraq mobile as stored in users.id: digits only, 07 + 9 digits. Accepts 964… and 7XXXXXXXXX. */
function normalizeUserPhoneId(raw) {
    let d = String(raw || '').replace(/\D/g, '');
    if (d.startsWith('964')) {
        const rest = d.slice(3);
        if (rest.length === 10 && rest.startsWith('7')) d = '0' + rest;
        else d = rest;
    }
    if (d.length === 10 && d.startsWith('7')) d = '0' + d;
    return d;
}

function sameLibId(a, b) {
    return String(a ?? '') === String(b ?? '');
}

function findLibraryByBookLibId(libraries, bookLibId) {
    return libraries.find(l => sameLibId(l.id, bookLibId));
}

/** 0.1 = 10% or 10 = 10% (percent-style). Returns 0..1 */
function normalizeDiscountFraction(raw) {
    let n = Number(raw);
    if (!Number.isFinite(n) || n <= 0) return 0;
    if (n > 1) n = Math.min(n / 100, 1);
    return n;
}

/** Nominatim requires a valid User-Agent; without it many clients get blocked or empty results. */
const NOMINATIM_FETCH = {
    headers: {
        Accept: 'application/json',
        'Accept-Language': 'ar,ku,en',
        'User-Agent': 'IslamBookLibrary/1.0 (https://github.com; delivery-address)'
    }
};

/** When OSM returns English (or variant), map to substrings that may appear in your settings city names. */
const OSM_EN_CITY_HINTS = [
    { pattern: /\bduhok\b|\bdohuk\b|\bnohadra\b/i, cityIncludesAny: ['دهو', 'دهۆ', 'Duhok', 'duhok', 'Nohadra'] },
    { pattern: /\berbil\b|\barbil\b|\brewari\b|\bhewler\b|\barbil governorate\b/i, cityIncludesAny: ['هەولێر', 'أربيل', 'اربیل', 'Erbil', 'erbil', 'هەولێر'] },
    { pattern: /\bsulaymaniyah\b|\bslemani\b|\bsulaimani\b/i, cityIncludesAny: ['سليمان', 'سلێم', 'Sulay', 'sulay'] },
    { pattern: /\bkirkuk\b|\bkrkuk\b/i, cityIncludesAny: ['کرکوك', 'کەرکووک', 'Kirkuk', 'kirkuk'] },
    { pattern: /\bmosul\b|\bninawa\b|\bnineveh\b/i, cityIncludesAny: ['موصل', 'مووسڵ', 'Mosul', 'mosul'] },
    { pattern: /\bbaghdad\b|\bbagdad\b/i, cityIncludesAny: ['بغداد', 'بەغداد', 'Baghdad'] },
    { pattern: /\bzakho\b|\bzaxo\b/i, cityIncludesAny: ['زاخو', 'Zakho', 'zakho'] },
    { pattern: /\bhalabja\b/i, cityIncludesAny: ['حلبجة', 'هەڵەبجە', 'Halabja'] },
    { pattern: /\bdukan\b|\bdukan district\b/i, cityIncludesAny: ['دوكان', 'دوکان', 'Dukan'] },
    { pattern: /\bakre\b|\baqrah\b/i, cityIncludesAny: ['عقرة', 'ئاکرێ', 'Akre'] }
];

function normalizeDeliveryToken(s) {
    if (s == null || typeof s !== 'string') return '';
    return s.toLowerCase().replace(/\s+/g, ' ').trim();
}

/**
 * Pick a value from app settings `cities` that best matches Nominatim address + display line.
 */
function matchDeliveryCityFromNominatim(address, cities, displayName) {
    if (!cities || !cities.length) return null;
    const parts = [];
    if (address && typeof address === 'object') {
        ['city', 'town', 'village', 'municipality', 'county', 'state_district', 'state'].forEach(k => {
            const v = address[k];
            if (v && typeof v === 'string') parts.push(v);
        });
    }
    if (displayName && typeof displayName === 'string') {
        displayName.split(',').forEach(chunk => {
            const t = chunk.trim();
            if (t.length >= 2) parts.push(t);
        });
    }
    const joinBlob = normalizeDeliveryToken(parts.join(' '));

    for (const c of cities) {
        if (!c) continue;
        const lc = normalizeDeliveryToken(c);
        if (lc.length < 2) continue;
        if (joinBlob.includes(lc)) return c;
    }
    for (const p of parts) {
        const lp = normalizeDeliveryToken(p);
        if (lp.length < 3) continue;
        for (const c of cities) {
            const lc = normalizeDeliveryToken(c);
            if (lc.includes(lp) || lp.includes(lc)) return c;
        }
    }
    for (const h of OSM_EN_CITY_HINTS) {
        if (h.pattern.test(joinBlob)) {
            for (const c of cities) {
                for (const sub of h.cityIncludesAny) {
                    if (!sub) continue;
                    if (c.includes(sub) || normalizeDeliveryToken(c).includes(normalizeDeliveryToken(sub))) return c;
                }
            }
        }
    }
    return null;
}

function escapeHtml(str) {
    if (str == null || str === '') return '';
    const div = document.createElement('div');
    div.textContent = str;
    return div.innerHTML;
}

/** Google Maps / OpenStreetMap style links only; else build from latitude/longitude. */
function orderMapsHref(o) {
    const link = String(o.locationLink || '').trim();
    if (/^https?:\/\//i.test(link)) return link;
    const la = o.latitude != null ? Number(o.latitude) : NaN;
    const ln = o.longitude != null ? Number(o.longitude) : NaN;
    if (!Number.isNaN(la) && !Number.isNaN(ln)) return `https://www.google.com/maps?q=${la},${ln}`;
    return '';
}

function orderDeliveryHtmlBlock(o, t) {
    const parts = [];
    const city = o.userCity ? String(o.userCity) : '';
    const addr = o.userAddress ? String(o.userAddress) : '';
    const line = [city, addr].filter(Boolean).join(' — ');
    if (line) {
        parts.push(`<div class="track-line"><i class="fas fa-map-marker-alt"></i> <span>${escapeHtml(line)}</span></div>`);
    }
    if (o.landmark) {
        parts.push(`<div class="track-line track-muted"><i class="fas fa-landmark"></i> ${escapeHtml(String(o.landmark))}</div>`);
    }
    const href = orderMapsHref(o);
    const la = o.latitude != null ? Number(o.latitude) : NaN;
    const ln = o.longitude != null ? Number(o.longitude) : NaN;
    const hasCoords = !Number.isNaN(la) && !Number.isNaN(ln);
    if (href) {
        const safeHref = href.replace(/"/g, '&quot;');
        const label = escapeHtml(t.map_open_google || 'Maps');
        parts.push(`<a class="track-map-btn" href="${safeHref}" target="_blank" rel="noopener noreferrer"><i class="fas fa-map-marked-alt"></i> ${label}</a>`);
    }
    if (hasCoords) {
        const ck = escapeHtml(t.order_coords_label || 'GPS');
        parts.push(`<div class="track-line track-coords"><span class="track-coords-k">${ck}</span> ${la.toFixed(6)}, ${ln.toFixed(6)}</div>`);
    }
    if (!parts.length) return '';
    const title = escapeHtml(t.order_delivery_block || '');
    return `<div class="track-delivery-info"><div class="track-delivery-title">${title}</div>${parts.join('')}</div>`;
}

const app = {
    state: {
        user: JSON.parse(localStorage.getItem('user_pro_max')) || null,
        cart: JSON.parse(localStorage.getItem('cart_pro_max')) || [],
        favs: JSON.parse(localStorage.getItem('favs_pro_max')) || [],
        orders: [],
        notifications: JSON.parse(localStorage.getItem('notifs_pro_max')) || [],
        darkMode: localStorage.getItem('theme_pro_max') === 'dark',
        lang: localStorage.getItem('lang_pro_max') || 'arabic', 
        
        appLoadedTime: Date.now(),
        currentLocation: null,
        mapReverseHint: '',

        currentBook: null,
        isEditMode: false,
        sortAsc: true,
        discount: 0,
        pointsDiscount: 0,
        verifyOrderId: null,
        ordersChannel: null,
        pointsChannel: null,
        activeLibFilter: null,
        deliveryFee: 0,
        isSubmitting: false,
        checkoutInProgress: false,
        books: [],
        libraries: [],
        cities: [],
        categories: [],
        pointRules: [],
        dataLoaded: false,
        uiFilter: 'all'
    },

    init() {
        if ('serviceWorker' in navigator) {
            navigator.serviceWorker.register('sw.js').catch(err => console.log('SW Error', err));
        }

        if (this.state.darkMode) document.body.setAttribute('data-theme', 'dark');
        this.updateTexts();
        this.checkOnlineStatus();
        this.fetchAllData();
        this.updateCartUI();
        this.checkHeaderStatus();
        this.checkNotifications();
        if(this.state.user) {
            this.fetchLiveOrders();
        }
        this.setupInputListeners();
    },

    checkOnlineStatus() {
        const handleStatus = () => {
            const overlay = document.getElementById('offline-overlay');
            if (navigator.onLine) {
                overlay.style.display = 'none';
            } else {
                overlay.style.display = 'flex';
            }
        };
        window.addEventListener('online', handleStatus);
        window.addEventListener('offline', handleStatus);
        handleStatus(); 
    },

    async fetchAllData() {
        document.getElementById('loader-overlay').style.opacity = '1';
        document.getElementById('loader-overlay').style.display = 'flex';

        let loadedCount = 0;
        const checkDone = () => {
            loadedCount++;
            if(loadedCount >= 5) {
                this.state.dataLoaded = true;
                document.getElementById('loader-overlay').style.opacity = '0';
                setTimeout(() => { document.getElementById('loader-overlay').style.display = 'none'; }, 500);
            }
        };

        const fetchBooks = async () => {
            const { data } = await db.from('books').select('*');
            if(data) {
                this.state.books = data.map(d => ({
                    docId: d.id.toString(),
                    ...d,
                    libId: d.libId != null && d.libId !== '' ? d.libId : d.shop_id
                }));
                this.renderBooks(this.state.books);
                checkDone();
            }
        };
        await fetchBooks();
        db.channel('public:books').on('postgres_changes', { event: '*', schema: 'public', table: 'books' }, () => fetchBooks()).subscribe();

        const fetchLibs = async () => {
            const { data } = await db.from('libraries').select('*');
            if(data) {
                this.state.libraries = data.map(d => ({ docId: d.id.toString(), ...d }));
                this.renderLibraries();
                checkDone();
            }
        };
        await fetchLibs();
        db.channel('public:libraries').on('postgres_changes', { event: '*', schema: 'public', table: 'libraries' }, () => fetchLibs()).subscribe();

        const fetchLocations = async () => {
            const { data: doc } = await db.from('settings').select('*').eq('id', 'locations').single();
            if(doc) {
                this.state.cities = doc.list || [];
                this.renderCityOptions();
                this.renderCityFilters();
                this.renderDeliveryOptions();
            }
            checkDone();
        };
        await fetchLocations();
        db.channel('public:settings:locations').on('postgres_changes', { event: '*', schema: 'public', table: 'settings', filter: 'id=eq.locations' }, () => fetchLocations()).subscribe();

        const fetchPointRules = async () => {
            const { data: doc } = await db.from('settings').select('*').eq('id', 'points_rules_dynamic').single();
            if(doc) {
                this.state.pointRules = doc.rules || [];
                this.renderPointRedeemOptions();
            }
            checkDone();
        };
        await fetchPointRules();
        db.channel('public:settings:points').on('postgres_changes', { event: '*', schema: 'public', table: 'settings', filter: 'id=eq.points_rules_dynamic' }, () => fetchPointRules()).subscribe();

        const fetchCategories = async () => {
            const { data: doc } = await db.from('settings').select('*').eq('id', 'categories').maybeSingle();
            if (doc && Array.isArray(doc.list)) {
                this.state.categories = doc.list.map(x => String(x).trim()).filter(Boolean);
            } else {
                this.state.categories = [];
            }
            this.renderDynamicCategoryChips();
            checkDone();
        };
        await fetchCategories();
        db.channel('public:settings:categories').on('postgres_changes', { event: '*', schema: 'public', table: 'settings', filter: 'id=eq.categories' }, () => fetchCategories()).subscribe();

        const fetchNotifs = async () => {
            const { data } = await db.from('notifications').select('*').order('id', { ascending: false }).limit(5);
            if(data) {
                let storedLastId = localStorage.getItem('last_seen_notif_id');
                let lastSeenId = storedLastId ? Number(storedLastId) : Date.now();
                if (!storedLastId) localStorage.setItem('last_seen_notif_id', lastSeenId);

                data.forEach(n => {
                    if (!this.state.user && n.targetPhone) return;
                    if (this.state.user && n.targetPhone && n.targetPhone !== this.state.user.phone) return;

                    this.addNotification(n.text, n.id);
                    if (Number(n.id) > lastSeenId) {
                        this.showToast("🔔 " + n.text);
                        lastSeenId = Number(n.id);
                        localStorage.setItem('last_seen_notif_id', lastSeenId);
                    }
                });
            }
        };
        await fetchNotifs();
        db.channel('public:notifications').on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'notifications' }, () => fetchNotifs()).subscribe();
    },

    toggleFilterPanel() {
        const panel = document.getElementById('filter-panel');
        panel.style.display = panel.style.display === 'none' ? 'block' : 'none';
    },

    advancedSearch() {
        const query = document.getElementById('search-input').value.toLowerCase().trim();
        const authorQuery = document.getElementById('filter-author').value.toLowerCase().trim();
        const minPrice = parseFloat(document.getElementById('filter-min-price').value) || 0;
        const maxPrice = parseFloat(document.getElementById('filter-max-price').value) || Infinity;
        const sortType = document.getElementById('filter-sort').value;
        
        let filtered = this.state.books.filter(b => {
            const matchTitle = b.title.toLowerCase().includes(query) || (b.desc && b.desc.toLowerCase().includes(query));
            const matchAuthor = !authorQuery || (b.author && b.author.toLowerCase().includes(authorQuery)) || (b.translator && b.translator.toLowerCase().includes(authorQuery));
            const matchPrice = b.price >= minPrice && b.price <= maxPrice;
            return matchTitle && matchAuthor && matchPrice;
        });

        if(sortType === 'low-high') {
            filtered.sort((a, b) => a.price - b.price);
        } else if(sortType === 'high-low') {
            filtered.sort((a, b) => b.price - a.price);
        } else {
            filtered = this.sortBooksByDiscountDesc(filtered);
        }

        this.renderBooks(filtered, { preSorted: true });
    },

    async enableNotifications() {
        this.showToast("ئاگەهداری ل سەر ڤی ئامێری نینە - زووتر بەردەست دەبێت");
    },

    renderCityOptions() {
        const options = this.state.cities.map(c => `<option value="${c}">${c}</option>`).join('');
        if(document.getElementById('reg-city')) document.getElementById('reg-city').innerHTML = options;
        if(document.getElementById('inp-city')) {
            document.getElementById('inp-city').innerHTML = options;
            if(this.state.user && this.state.user.city) document.getElementById('inp-city').value = this.state.user.city;
        }
    },
    
    renderDeliveryOptions() {
        const select = document.getElementById('delivery-city-select');
        if(!select) return;
        const options = `<option value="">-- هەڵبژێرە --</option>` + 
                        this.state.cities.map(c => `<option value="${c}">${c}</option>`).join('');
        select.innerHTML = options;
    },

    renderCityFilters() {
        const container = document.getElementById('city-filters');
        container.innerHTML = this.state.cities.map(c => 
            `<div class="cat-chip" onclick="app.filterCity('${c}')">${c}</div>`
        ).join('');
    },

    renderPointRedeemOptions() {
        const select = document.getElementById('points-select');
        let html = `<option value="0">هەڵبژێرە</option>`;
        this.state.pointRules.forEach(rule => {
            const pct = Math.round(normalizeDiscountFraction(rule.discount) * 100);
            html += `<option value="${rule.points}">${rule.points} خاڵ (-${pct}%)</option>`;
        });
        select.innerHTML = html;
    },

    setupInputListeners() {
        const phoneInputs = ['login-phone', 'reg-phone', 'verify-input', 'inp-phone'];
        phoneInputs.forEach(id => {
            const el = document.getElementById(id);
            if(el) {
                el.addEventListener('input', function(e) {
                    this.value = this.value.replace(/[^0-9]/g, '');
                });
            }
        });
        const syncDeliveryMap = () => {
            if (this.state.currentLocation) this.updateDeliveryPreviewMap();
        };
        ['delivery-address', 'delivery-landmark'].forEach(id => {
            const el = document.getElementById(id);
            if (el) el.addEventListener('input', syncDeliveryMap);
        });
        const citySel = document.getElementById('delivery-city-select');
        if (citySel) citySel.addEventListener('change', syncDeliveryMap);
    },

    async checkHeaderStatus() {
        const icon = document.getElementById('header-user-status');
        if(this.state.user) {
            icon.innerHTML = `<i class="fas fa-user-check"></i>`;
            document.getElementById('profile-guest').classList.add('hidden');
            document.getElementById('profile-user').classList.remove('hidden');
            document.getElementById('points-redeem-section').style.display = 'block';
            this.updateProfileUI(); this.renderOrderHistory();

            if(!this.state.pointsChannel) {
                const fetchUser = async () => {
                    const { data } = await db.from('users').select('*').eq('id', this.state.user.phone).single();
                    if(data) {
                        this.state.user.points = data.points || 0;
                        this.state.user.name = data.name;
                        this.state.user.city = data.city;
                        this.saveUserLocally();
                        this.updateProfileUI(); 
                        this.updateCartUI(); 
                    }
                };
                await fetchUser();
                
                this.state.pointsChannel = db.channel(`public:users:${this.state.user.phone}`)
                    .on('postgres_changes', { event: '*', schema: 'public', table: 'users', filter: `id=eq.${this.state.user.phone}` }, () => {
                        fetchUser();
                    }).subscribe();
            }

        } else {
            icon.innerHTML = `<i class="far fa-user"></i>`;
            document.getElementById('profile-guest').classList.remove('hidden');
            document.getElementById('profile-user').classList.add('hidden');
            document.getElementById('points-redeem-section').style.display = 'none';
            if(this.state.pointsChannel) {
                db.removeChannel(this.state.pointsChannel);
                this.state.pointsChannel = null;
            }
        }
    },

    async fetchLiveOrders() {
        if (!this.state.user) return;
        if (this.state.ordersChannel) db.removeChannel(this.state.ordersChannel);
        const userPhone = normalizeUserPhoneId(this.state.user.id || this.state.user.phone);

        const fetchOrders = async () => {
            const { data, error } = await db.from('orders').select('*').eq('userId', userPhone).order('id', { ascending: false });
            if (error) {
                console.error('fetchOrders:', error);
                return;
            }
            if (data) {
                this.state.orders = data.map(d => ({ docId: d.id.toString(), ...d }));
                this.renderOrderHistory();
            }
        };

        await fetchOrders();

        this.state.ordersChannel = db.channel(`public:orders:${userPhone}`)
            .on('postgres_changes', { event: '*', schema: 'public', table: 'orders', filter: `userId=eq.${userPhone}` }, () => {
                fetchOrders();
            }).subscribe();
    },

    renderOrderHistory() {
        const list = document.getElementById('live-orders-list');
        if (!list) return;
        const t = translations[this.state.lang];
        if(!this.state.user || this.state.orders.length === 0) {
            list.innerHTML = `<div style="text-align:center; padding:30px; opacity:0.6;"><i class="fas fa-box-open" style="font-size:3rem; margin-bottom:10px;"></i><p>هیچ داواکارییەک نینە</p></div>`;
            return;
        }
        list.innerHTML = this.state.orders.map(o => {
            let statusBadge = '', actionArea = '', cancelButton = '';
            
            if(o.status === 'waiting') {
                statusBadge = `<div class="track-status-badge st-wait"><i class="fas fa-clock"></i> ${t['wait']}</div>`;
                cancelButton = `<div class="btn-cancel-order" onclick="app.cancelOrder('${o.docId}')"><i class="fas fa-times"></i></div>`;
            } else if(o.status === 'approved') {
                statusBadge = `<div class="track-status-badge st-done"><i class="fas fa-check-circle"></i> ${t['approved']}</div>`;
                actionArea = `<button class="btn-confirm-order" onclick="app.openVerifyModal(${o.id})">${t['confirm_btn']}</button>`;
            } else if(o.status === 'delivered') {
                statusBadge = `<div class="track-status-badge st-del"><i class="fas fa-truck"></i> ${t['delivered']}</div>`;
            } else if(o.status === 'canceled') {
                statusBadge = `<div class="track-status-badge st-cancel"><i class="fas fa-ban"></i> ${t['canceled']}</div>`;
            }

            const itemsText = (o.items || []).map(i => `• ${i.title} <span style="font-size:0.8em; color:#888;">(x${i.qty})</span>`).join('<br>');
            const deliveryBlock = orderDeliveryHtmlBlock(o, t);
            return `
            <div class="track-card">
                <div class="track-header">
                    <span class="track-id">#${o.id.toString().slice(-6)}</span>
                    <div style="display:flex; gap:10px; align-items:center;">
                        <div style="text-align:left;"><div class="track-date">${o.date}</div><div style="font-size:0.7rem; color:#aaa;">${o.time}</div></div>
                        ${cancelButton}
                    </div>
                </div>
                ${statusBadge}
                <div class="track-items">${itemsText}</div>
                ${deliveryBlock}
                <div class="track-footer"><span>${t['total']}</span><span class="track-total">${Number(o.total).toLocaleString()} IQD</span></div>
                ${actionArea ? '<div style="margin-top:15px;">'+actionArea+'</div>' : ''}
            </div>
        `}).join('');
    },

    async cancelOrder(docId) {
        if(confirm("دڵنیای ل هەلوەشاندنا داواکاریێ؟")) {
            try {
                const { data } = await db.from('orders').select('*').eq('id', docId).single();
                if (data && data.status === 'waiting') {
                    await db.from('orders').update({ status: 'canceled' }).eq('id', docId);
                    if (data.pointsUsed && data.pointsUsed > 0) {
                        const { data: userDoc } = await db.from('users').select('points').eq('id', data.userId).single();
                        if(userDoc) {
                            await db.from('users').update({ points: userDoc.points + data.pointsUsed }).eq('id', data.userId);
                        }
                        
                        if (this.state.user && this.state.user.phone === data.userId) {
                            this.state.user.points = (this.state.user.points || 0) + data.pointsUsed;
                            this.saveUserLocally();
                            this.updateProfileUI();
                        }
                    }
                    this.showToast("داواکاری هاتە هەلوەشاندن 🗑️");
                }
            } catch (err) { this.showToast("هەڵە ل هەلوەشاندنێ! ❌"); }
        }
    },

    addNotification(text, id) {
        const notifId = id || Date.now();
        const exists = this.state.notifications.find(n => n.id === notifId);
        if(exists) return;

        const notif = { id: notifId, text: text, read: false, time: new Date().toLocaleTimeString() };
        this.state.notifications.unshift(notif);
        this.saveNotifications();
        this.checkNotifications();
    },

    saveNotifications() { localStorage.setItem('notifs_pro_max', JSON.stringify(this.state.notifications)); },
    checkNotifications() {
        const unread = this.state.notifications.filter(n => !n.read).length;
        const dot = document.getElementById('notif-dot');
        if (unread > 0) dot.classList.add('show'); else dot.classList.remove('show');
        this.renderNotifications();
    },
    toggleNotif() {
        const dropdown = document.getElementById('notif-dropdown');
        dropdown.classList.toggle('show');
        
        if (dropdown.classList.contains('show')) {
            this.state.notifications.forEach(n => n.read = true);
            this.saveNotifications();
            document.getElementById('notif-dot').classList.remove('show');
        }
    },
    renderNotifications() {
        const list = document.getElementById('notif-dropdown');
        if (this.state.notifications.length === 0) { list.innerHTML = `<div style="text-align:center; color:var(--text-light); padding:10px;">هیچ ئاگەهدارییەک نینە</div>`; } 
        else {
            list.innerHTML = this.state.notifications.map(n => `<div class="notif-item"><i class="fas fa-info-circle"></i><div><div>${n.text}</div><div style="font-size:0.7rem; color:var(--text-light);">${n.time}</div></div></div>`).join('');
        }
    },

    async requestBook() {
        const val = document.getElementById('req-book-input').value.trim();
        const t = translations[this.state.lang];
        if(!val) return this.showToast("تکایە ناڤێ پەرتووکێ بنڤیسە ⚠️");
        
        try {
            await db.from('requests').insert([{
                bookName: val,
                user: this.state.user ? this.state.user.phone : 'Guest',
                date: new Date().toISOString()
            }]);
            this.showToast(t['sent_msg']);
            document.getElementById('req-book-input').value = "";
        } catch(e) {
            console.error("No requests table created, ignoring request save.");
            this.showToast(t['sent_msg']);
            document.getElementById('req-book-input').value = "";
        }
    },

    toggleLangMenu() { document.getElementById('lang-menu').classList.toggle('show'); },
    setLang(langCode) {
        this.state.lang = langCode;
        localStorage.setItem('lang_pro_max', langCode);
        this.updateTexts();
        document.getElementById('lang-menu').classList.remove('show');
        this.updateCartUI(); 
        this.renderOrderHistory(); 
        this.updateProfileUI();
        if (this.state.currentLocation) this.updateDeliveryPreviewMap();
        if (this.mapInstance && this.mapMarker) this.refreshMapLocationSummary();
    },
    updateTexts() {
        const t = translations[this.state.lang];
        document.querySelectorAll('[data-lang]').forEach(el => { const key = el.getAttribute('data-lang'); if (t[key]) el.innerText = t[key]; });
        document.getElementById('search-input').placeholder = t['search_place'];
        document.getElementById('req-book-input').placeholder = t['req_desc'].split('،')[0] + "...";
        const mapSearch = document.getElementById('map-search-input');
        if (mapSearch && t['map_search_placeholder']) mapSearch.placeholder = t['map_search_placeholder'];
    },

    toggleAuthOverlay() { document.getElementById('auth-overlay').classList.toggle('hidden'); },
    switchAuth(type) {
        if(type === 'register') { document.getElementById('login-form').classList.add('hidden'); document.getElementById('register-form').classList.remove('hidden'); } 
        else { document.getElementById('login-form').classList.remove('hidden'); document.getElementById('register-form').classList.add('hidden'); }
    },
    validatePhone(phone) { const cleaned = String(phone || '').replace(/\D/g, ''); return /^07\d{9}$/.test(cleaned); },

    /**
     * users.id may be 07xxxxxxxx or legacy 7xxxxxxxx — try both. Uses maybeSingle so “no row” is not an error.
     */
    async fetchUserRowByPhoneCandidates(normalizedPhone) {
        if (!normalizedPhone) return { data: null, error: null };
        const variants = [normalizedPhone];
        if (normalizedPhone.length === 11 && normalizedPhone.startsWith('0')) {
            variants.push(normalizedPhone.slice(1));
        }
        const seen = new Set();
        for (const id of variants) {
            if (seen.has(id)) continue;
            seen.add(id);
            const { data, error } = await db.from('users').select('*').eq('id', id).maybeSingle();
            if (error) return { data: null, error };
            if (data) return { data, error: null };
        }
        return { data: null, error: null };
    },

    async register() {
        const t = translations[this.state.lang];
        const name = document.getElementById('reg-name').value.trim();
        const phone = normalizeUserPhoneId(document.getElementById('reg-phone').value.trim());
        const pass = document.getElementById('reg-pass').value.trim();
        const address = document.getElementById('reg-address').value.trim();
        const city = document.getElementById('reg-city').value;
        const age = document.getElementById('reg-age').value.trim();
        const gender = document.querySelector('input[name="gender"]:checked').value;

        if (!name || !phone || !address || !age || !pass) return this.showToast("تکایە هەمی خانان پڕ بکە ⚠️");
        if (!this.validatePhone(phone)) return this.showToast(t.login_phone_invalid || "ژمارا مۆبایلێ دڤێت 11 ژمارە بیت (07...) ⚠️");
        
        try {
            const { data: userDoc, error: lookupErr } = await this.fetchUserRowByPhoneCandidates(phone);
            if (lookupErr) {
                console.error('Register lookup:', lookupErr);
                return this.showToast(t.login_db_error);
            }
            if (userDoc) return this.showToast("ئەڤ ژمارە پێشتر هاتیە تۆمارکرن ⚠️");

            const { error } = await db.from('users').insert([{
                id: phone, name, phone, password: pass, address, city, age, gender, points: 0
            }]);
            
            if (error) throw error;
            
            this.state.user = { name, phone, address, city, age, gender, points: 0 };
            this.saveUserLocally(); this.toggleAuthOverlay(); this.showToast("بەخێرهاتی! هەژمار دروست بوو ✅");
            this.checkHeaderStatus(); this.fetchLiveOrders();
        } catch (error) {
            console.error("Register Error:", error);
            this.showToast("کێشەیەک هەیە! دووبارە هەوڵبدە ❌");
        }
    },

    async login() {
        const t = translations[this.state.lang];
        const phone = normalizeUserPhoneId(document.getElementById('login-phone').value.trim());
        const pass = document.getElementById('login-pass').value.trim();
        if (!phone || !pass) return this.showToast("تکایە هەمی خانان پڕ بکە ⚠️");
        if (!this.validatePhone(phone)) return this.showToast(t.login_phone_invalid || "ژمارا مۆبایلێ دڤێت 11 ژمارە بیت (07...) ⚠️");
        try {
            const { data: doc, error } = await this.fetchUserRowByPhoneCandidates(phone);
            if (error) {
                console.error('Login lookup:', error);
                return this.showToast(t.login_db_error);
            }
            if (!doc) {
                if (confirm(t.login_no_account_confirm || "ئەڤ ژمارە نینە. تە دڤێت هەژمارەکا نوێ دروست بکەی؟")) {
                    this.switchAuth('register');
                    document.getElementById('reg-phone').value = phone;
                }
                return;
            }
            if (doc.password === pass) {
                this.state.user = doc;
                if (!this.state.user.points) this.state.user.points = 0;
                this.saveUserLocally();
                this.toggleAuthOverlay();
                this.showToast("چوونە ژوور سەرکەفتی بوو ✅");
                this.checkHeaderStatus();
                this.fetchLiveOrders();
            } else {
                this.showToast("وشەی نهێنی هەڵەیە! ❌");
            }
        } catch (error) {
            console.error('Login:', error);
            this.showToast(t.login_db_error);
        }
    },

    logout() {
        if(confirm("دڵنیای ل دەرکەڤتنێ؟")) {
            localStorage.removeItem('user_pro_max');
            this.state.user = null; this.state.orders = [];
            if(this.state.ordersChannel) db.removeChannel(this.state.ordersChannel); 
            if(this.state.pointsChannel) { db.removeChannel(this.state.pointsChannel); this.state.pointsChannel = null; }
            location.reload();
        }
    },
    saveUserLocally() { localStorage.setItem('user_pro_max', JSON.stringify(this.state.user)); },

    applyPointsDiscount() {
        const select = document.getElementById('points-select');
        const pointsNeeded = parseInt(select.value);
        const currentPoints = this.state.user ? this.state.user.points : 0;
        const msg = document.getElementById('points-msg');

        if(pointsNeeded === 0) {
            this.state.pointsDiscount = 0;
            msg.innerText = "";
            this.updateCartUI();
            return;
        }
        const rule = this.state.pointRules.find(r => Number(r.points) === pointsNeeded);
        if(currentPoints >= pointsNeeded && rule) {
            this.state.pointsDiscount = normalizeDiscountFraction(rule.discount);
            msg.innerText = "داشکاندن چالاک بوو ✅";
            msg.style.color = "var(--success)";
            this.updateCartUI();
        } else {
            this.state.pointsDiscount = 0;
            msg.innerText = "خاڵێن تە تێر ناکەن ❌";
            msg.style.color = "var(--danger)";
            select.value = "0";
            this.updateCartUI();
        }
    },
    
    // MAP LOGIC
    mapInstance: null,
    mapMarker: null,
    deliveryPreviewMap: null,
    deliveryPreviewMarker: null,
    mapReverseTimer: null,

    onMapMarkerMoved() {
        this.refreshMapLocationSummary();
        if (!this.mapMarker) return;
        const ll = this.mapMarker.getLatLng();
        this.scheduleMapReverse(ll.lat, ll.lng);
    },

    scheduleMapReverse(lat, lng) {
        if (this.mapReverseTimer) clearTimeout(this.mapReverseTimer);
        this.state.mapReverseHint = translations[this.state.lang]['map_loading_address'];
        this.refreshMapLocationSummary();
        this.mapReverseTimer = setTimeout(async () => {
            this.mapReverseTimer = null;
            try {
                const res = await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}`, NOMINATIM_FETCH);
                const data = await res.json();
                this.state.mapReverseHint = (data && data.display_name) ? data.display_name : '—';
            } catch (e) {
                this.state.mapReverseHint = '—';
            }
            this.refreshMapLocationSummary();
        }, 650);
    },

    getDeliveryContext() {
        const sel = document.getElementById('delivery-city-select');
        const city = (sel && sel.selectedIndex >= 0 && sel.value) ? (sel.selectedOptions[0].text || '—') : '—';
        const address = (document.getElementById('delivery-address') || {}).value?.trim() || '—';
        const landmark = (document.getElementById('delivery-landmark') || {}).value?.trim() || '—';
        let lat = null;
        let lng = null;
        if (this.mapMarker) {
            const ll = this.mapMarker.getLatLng();
            lat = ll.lat;
            lng = ll.lng;
        }
        return { city, address, landmark, lat, lng, reverse: this.state.mapReverseHint || '—' };
    },

    refreshMapLocationSummary() {
        const t = translations[this.state.lang];
        const ctx = this.getDeliveryContext();
        const coordsStr = (ctx.lat != null && ctx.lng != null)
            ? `${ctx.lat.toFixed(6)}, ${ctx.lng.toFixed(6)}`
            : '—';

        const setTxt = (id, val) => {
            const el = document.getElementById(id);
            if (el) el.textContent = val;
        };
        setTxt('map-sum-city', ctx.city);
        setTxt('map-sum-address', ctx.address);
        setTxt('map-sum-landmark', ctx.landmark);
        setTxt('map-sum-coords', coordsStr);
        setTxt('map-sum-reverse', ctx.reverse);

        if (this.mapMarker) {
            const html = `<div class="map-popup-summary" style="font-size:12px;line-height:1.45;max-width:260px;text-align:right;direction:rtl;">
                <strong>${escapeHtml(t.map_label_city)}:</strong> ${escapeHtml(ctx.city)}<br>
                <strong>${escapeHtml(t.map_label_address)}:</strong> ${escapeHtml(ctx.address)}<br>
                <strong>${escapeHtml(t.map_label_landmark)}:</strong> ${escapeHtml(ctx.landmark)}<br>
                <strong>${escapeHtml(t.map_label_coords)}:</strong> ${escapeHtml(coordsStr)}<br>
                <strong>${escapeHtml(t.map_reverse)}:</strong> ${escapeHtml(ctx.reverse || '—')}
            </div>`;
            this.mapMarker.bindPopup(html);
        }
    },

    buildPreviewPopupHtml() {
        const t = translations[this.state.lang];
        const sel = document.getElementById('delivery-city-select');
        const city = (sel && sel.selectedIndex >= 0 && sel.value) ? (sel.selectedOptions[0].text || '—') : '—';
        const address = (document.getElementById('delivery-address') || {}).value?.trim() || '—';
        const landmark = (document.getElementById('delivery-landmark') || {}).value?.trim() || '—';
        const loc = this.state.currentLocation;
        const coordsStr = loc ? `${Number(loc.lat).toFixed(6)}, ${Number(loc.lng).toFixed(6)}` : '—';
        const rev = (loc && loc.displayName) ? loc.displayName : '—';
        return `<div class="map-popup-summary" style="font-size:12px;line-height:1.45;max-width:260px;text-align:right;direction:rtl;">
            <strong>${escapeHtml(t.map_label_city)}:</strong> ${escapeHtml(city)}<br>
            <strong>${escapeHtml(t.map_label_address)}:</strong> ${escapeHtml(address)}<br>
            <strong>${escapeHtml(t.map_label_landmark)}:</strong> ${escapeHtml(landmark)}<br>
            <strong>${escapeHtml(t.map_label_coords)}:</strong> ${escapeHtml(coordsStr)}<br>
            <strong>${escapeHtml(t.map_reverse)}:</strong> ${escapeHtml(rev)}
        </div>`;
    },

    destroyDeliveryPreviewMap() {
        if (this.deliveryPreviewMap) {
            try { this.deliveryPreviewMap.remove(); } catch (e) {}
            this.deliveryPreviewMap = null;
            this.deliveryPreviewMarker = null;
        }
        const wrap = document.getElementById('delivery-map-preview-wrap');
        if (wrap) wrap.classList.add('hidden');
    },

    updateDeliveryPreviewMap() {
        const loc = this.state.currentLocation;
        if (!loc || loc.lat == null || loc.lng == null) {
            this.destroyDeliveryPreviewMap();
            return;
        }
        const wrap = document.getElementById('delivery-map-preview-wrap');
        const ext = document.getElementById('delivery-map-open-ext');
        if (wrap) wrap.classList.remove('hidden');
        if (ext) {
            ext.href = `https://www.google.com/maps?q=${loc.lat},${loc.lng}`;
            ext.style.display = 'inline-block';
        }

        const el = document.getElementById('delivery-map-preview');
        if (!el) return;

        const lat = loc.lat;
        const lng = loc.lng;

        if (!this.deliveryPreviewMap) {
            this.deliveryPreviewMap = L.map('delivery-map-preview', { zoomControl: true }).setView([lat, lng], 15);
            L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
                attribution: '&copy; OpenStreetMap'
            }).addTo(this.deliveryPreviewMap);
            this.deliveryPreviewMarker = L.marker([lat, lng]).addTo(this.deliveryPreviewMap);
            this.deliveryPreviewMarker.bindPopup(this.buildPreviewPopupHtml());
        } else {
            this.deliveryPreviewMap.setView([lat, lng], 15);
            this.deliveryPreviewMarker.setLatLng([lat, lng]);
            this.deliveryPreviewMarker.bindPopup(this.buildPreviewPopupHtml());
        }
        setTimeout(() => {
            if (this.deliveryPreviewMap) this.deliveryPreviewMap.invalidateSize();
        }, 150);
    },

    openMapModal() {
        document.getElementById('map-modal').classList.remove('hidden');

        if (!this.mapInstance) {
            const defaultLat = 36.8679;
            const defaultLng = 42.9884;
            this.mapInstance = L.map('map-container').setView([defaultLat, defaultLng], 13);

            L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
                attribution: '&copy; OpenStreetMap contributors'
            }).addTo(this.mapInstance);

            this.mapMarker = L.marker([defaultLat, defaultLng], { draggable: true }).addTo(this.mapInstance);

            this.mapMarker.on('dragend', () => this.onMapMarkerMoved());
            this.mapInstance.on('click', (e) => {
                this.mapMarker.setLatLng(e.latlng);
                this.onMapMarkerMoved();
            });

            if (this.state.currentLocation && this.state.currentLocation.lat != null) {
                const { lat, lng } = this.state.currentLocation;
                this.mapInstance.setView([lat, lng], 15);
                this.mapMarker.setLatLng([lat, lng]);
            } else if (navigator.geolocation) {
                navigator.geolocation.getCurrentPosition(
                    position => {
                        const lat = position.coords.latitude;
                        const lng = position.coords.longitude;
                        this.mapInstance.setView([lat, lng], 15);
                        this.mapMarker.setLatLng([lat, lng]);
                        this.onMapMarkerMoved();
                    },
                    () => this.onMapMarkerMoved()
                );
            }
            this.onMapMarkerMoved();
            setTimeout(() => {
                if (this.mapInstance) {
                    this.mapInstance.invalidateSize();
                    this.onMapMarkerMoved();
                }
            }, 120);
        } else {
            if (this.state.currentLocation && this.state.currentLocation.lat != null) {
                const { lat, lng } = this.state.currentLocation;
                this.mapMarker.setLatLng([lat, lng]);
                this.mapInstance.setView([lat, lng], 15);
            }
            const fixLayout = () => {
                if (!this.mapInstance) return;
                this.mapInstance.invalidateSize();
                requestAnimationFrame(() => {
                    if (this.mapInstance) {
                        this.mapInstance.invalidateSize();
                        this.onMapMarkerMoved();
                    }
                });
            };
            setTimeout(fixLayout, 80);
            setTimeout(fixLayout, 320);
        }
    },

    closeMapModal() {
        if (this.mapReverseTimer) {
            clearTimeout(this.mapReverseTimer);
            this.mapReverseTimer = null;
        }
        document.getElementById('map-modal').classList.add('hidden');
    },

    /**
     * Fill address + match delivery city from Nominatim reverse JSON; refreshes cart delivery fee when city matches.
     */
    applyNominatimToDelivery(data) {
        if (!data) return null;
        const matched = matchDeliveryCityFromNominatim(data.address, this.state.cities, data.display_name);
        if (data.display_name) {
            const inp = document.getElementById('delivery-address');
            if (inp) inp.value = data.display_name;
        }
        if (matched) {
            const sel = document.getElementById('delivery-city-select');
            if (sel && [...sel.options].some(o => o.value === matched)) {
                sel.value = matched;
                this.updateCartUI();
                const t = translations[this.state.lang];
                this.showToast(`${t.map_city_auto || ''}: ${matched} 📍`);
                return matched;
            }
        }
        return null;
    },

    async searchMapLocation() {
        const query = document.getElementById('map-search-input').value.trim();
        if (!query) return;
        if (!this.mapInstance || !this.mapMarker) return;

        try {
            const res = await fetch(`https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(query)}`, NOMINATIM_FETCH);
            const data = await res.json();
            if (data && data.length > 0) {
                const lat = parseFloat(data[0].lat);
                const lon = parseFloat(data[0].lon);
                this.mapInstance.setView([lat, lon], 15);
                this.mapMarker.setLatLng([lat, lon]);
                this.onMapMarkerMoved();
            } else {
                this.showToast("جهـ نەهاتە دیتن ❌");
            }
        } catch (e) {
            this.showToast("هەڵەیەک ڕوویدا لە گەڕانەکە ❌");
        }
    },

    async confirmMapLocation() {
        const latlng = this.mapMarker.getLatLng();
        let displayName = this.state.mapReverseHint;
        if (!displayName || displayName === translations[this.state.lang]['map_loading_address']) {
            displayName = '';
        }

        let autoCity = null;
        try {
            const res = await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${latlng.lat}&lon=${latlng.lng}`, NOMINATIM_FETCH);
            const data = await res.json();
            if (data) {
                autoCity = this.applyNominatimToDelivery(data);
                if (data.display_name) displayName = data.display_name;
            }
        } catch (e) {
            console.log('Reverse geocoding error', e);
        }

        this.state.currentLocation = {
            lat: latlng.lat,
            lng: latlng.lng,
            displayName: displayName || ''
        };

        const btn = document.getElementById('btn-map-loc');
        btn.classList.add('active');
        btn.innerHTML = '<i class="fas fa-check"></i> جهـ هاتە دیتن ✅';

        this.updateDeliveryPreviewMap();
        this.closeMapModal();
        if (!autoCity) this.showToast("جهێ تە هاتە دیارکرن 📍");
    },

    getLocation() {
        if (navigator.geolocation) {
            const btn = document.getElementById('btn-map-loc');
            const t = translations[this.state.lang];
            btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> جاری دیتنا جهی...';

            navigator.geolocation.getCurrentPosition(position => {
                const lat = position.coords.latitude;
                const lng = position.coords.longitude;
                this.state.currentLocation = { lat, lng, displayName: '' };
                btn.classList.add('active');
                btn.innerHTML = '<i class="fas fa-check"></i> جهـ هاتە دیتن ✅';
                this.updateDeliveryPreviewMap();
                (async () => {
                    let autoCity = null;
                    try {
                        const res = await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}`, NOMINATIM_FETCH);
                        const data = await res.json();
                        if (data) {
                            autoCity = this.applyNominatimToDelivery(data);
                            if (data.display_name) this.state.currentLocation.displayName = data.display_name;
                            this.updateDeliveryPreviewMap();
                        }
                    } catch (e) { /* ignore */ }
                    if (!autoCity) this.showToast("جهێ تە هاتە دیارکرن 📍");
                })();
            }, error => {
                this.showToast("نەشیام جهی دیاربکەم ❌");
                btn.innerHTML = `<i class="fas fa-map-marked-alt"></i> <span id="map-btn-text" data-lang="map_pick_btn">${t.map_pick_btn}</span>`;
            });
        } else {
            this.showToast("GPS ل سەر ڤی ئامێری نینە");
        }
    },

    async smartCheckout() {
        const t = translations[this.state.lang];
        if(this.state.cart.length === 0) return this.showToast(t['empty_cart'] + " 🛒");
        
        if(!this.state.user) {
            this.showToast("تکایە سەرەتا چوونە ژوورێ بکە 🔒");
            this.toggleAuthOverlay();
            return;
        }
        
        const selectedCity = document.getElementById('delivery-city-select').value;
        const userAddress = document.getElementById('delivery-address').value.trim();
        const userLandmark = document.getElementById('delivery-landmark').value.trim();

        if(!selectedCity || selectedCity === "") {
            const sel = document.getElementById('delivery-city-select');
            sel.style.borderColor = 'red';
            sel.focus();
            setTimeout(() => sel.style.borderColor = '#e67e22', 1000);
            return this.showToast("تکایە باژێڕ / دەڤەرێ هەڵبژێرە ⚠️");
        }

        if(!userAddress) {
            const inp = document.getElementById('delivery-address');
            inp.style.borderColor = 'red';
            inp.focus();
            setTimeout(() => inp.style.borderColor = '#e67e22', 1000);
            return this.showToast("تکایە ناڤنیشانەکێ بنڤیسە 🏠");
        }

        const verificationCode = Math.floor(1000 + Math.random() * 9000).toString();
        
        let totalBooks = 0;
        let verifiedItems = [];

        for (let item of this.state.cart) {
            const originalBook = this.state.books.find(b => b.id == item.id);
            if(originalBook) {
                const lib = findLibraryByBookLibId(this.state.libraries, originalBook.libId);
                let realPrice = Number(originalBook.price);
                const libDiscount = lib ? normalizeDiscountFraction(lib.discountPercent) : 0;

                if(libDiscount > 0) {
                    realPrice = realPrice - (realPrice * libDiscount);
                }
                if(item.bulkQty && item.qty >= item.bulkQty) {
                     realPrice = item.bulkPrice || realPrice;
                }

                totalBooks += (realPrice * item.qty);
                verifiedItems.push({
                    id: item.id,
                    title: item.title,
                    img: item.img,
                    price: realPrice,
                    qty: item.qty,
                    libId: item.libId,
                    bulkQty: item.bulkQty,
                    bulkPrice: item.bulkPrice
                });
            }
        }
        
        let delivery = this.state.deliveryFee; 
        
        let totalDiscountPercent = normalizeDiscountFraction(this.state.discount) + normalizeDiscountFraction(this.state.pointsDiscount);
        if (totalDiscountPercent > 1) totalDiscountPercent = 1;
        const discountAmount = totalBooks * totalDiscountPercent;
        const finalTotal = (totalBooks + delivery) - discountAmount;
        
        const pointsUsed = parseInt(document.getElementById('points-select').value) || 0;
        const earnedPoints = Math.floor(finalTotal / 2000);

        if (verifiedItems.length === 0) {
            return this.showToast(t['empty_cart'] + " 🛒");
        }

        const orderId = Date.now();
        const userPhone = normalizeUserPhoneId(this.state.user.id || this.state.user.phone);
        if (!userPhone) {
            return this.showToast("هەڵە لە ناسنامەی بەکارهێنەر — دووبارە بچۆ ژوورەوە 🔒");
        }

        // VERIFY POINTS
        if (pointsUsed > 0) {
            try {
                const { data: userDoc } = await db.from('users').select('points').eq('id', userPhone).single();
                if (!userDoc || (userDoc.points || 0) < pointsUsed) {
                    return this.showToast("خاڵەکانت بەش ناکات بۆ ئەم داشکاندنە ❌");
                }
            } catch (e) {
                return this.showToast("هەڵە لە پشکنینی خاڵەکان ❌");
            }
        }

        let mapLink = "";
        let orderLat = null;
        let orderLng = null;
        if (this.state.currentLocation) {
            orderLat = this.state.currentLocation.lat;
            orderLng = this.state.currentLocation.lng;
            mapLink = `https://www.google.com/maps?q=${orderLat},${orderLng}`;
        }

        const customerName = (this.state.user.name || '').trim() || userPhone || 'بەکارهێنەر';

        const newOrder = {
            id: orderId.toString(),
            userId: userPhone,
            userName: customerName,
            customer_name: customerName,
            customer_phone: userPhone,
            userAddress: userAddress,
            userCity: selectedCity,
            landmark: userLandmark || null,
            locationLink: mapLink || null,
            latitude: orderLat,
            longitude: orderLng,
            date: new Date().toLocaleDateString('ku-IQ'),
            time: new Date().toLocaleTimeString(),
            items: verifiedItems,
            total: finalTotal,
            deliveryFee: delivery,
            earnedPoints: earnedPoints,
            pointsUsed: pointsUsed,
            status: 'waiting',
            code: verificationCode
        };

        if (this.state.checkoutInProgress) return;
        this.state.checkoutInProgress = true;

        try {
            const { error: insertError } = await db.from('orders').insert([newOrder]).select('id');

            if (insertError) {
                console.error('orders.insert:', insertError);
                const rlsHint =
                    insertError.code === '42501' ||
                    (insertError.message && /row-level security|RLS|permission denied/i.test(insertError.message))
                        ? '\n\nفایلی orders_rls_anon.sql لە SQL Editor جێبەجێ بکە، یان orders لە disable_rls.sql کوژێنەوە.'
                        : '';
                this.showToast('داواکاری پاشەکەوت نەبوو ❌');
                alert('داواکاری نەچووە ناو داتابەیس:\n' + (insertError.message || '') + rlsHint);
                return;
            }

            if (pointsUsed > 0) {
                const currentP = parseInt(this.state.user.points, 10) || 0;
                let newPoints = currentP - pointsUsed;
                if (newPoints < 0) newPoints = 0;

                const { data: userDoc, error: ptErr } = await db.from('users').select('points').eq('id', userPhone).single();
                if (!ptErr && userDoc) {
                    await db.from('users').update({ points: userDoc.points - pointsUsed }).eq('id', userPhone);
                }
                this.state.user.points = newPoints;
                this.saveUserLocally();
            }

            this.state.cart = [];
            this.saveCart();

            await this.fetchLiveOrders();

            this.showToast(t['sent_msg']);

            document.getElementById('points-select').value = '0';
            document.getElementById('delivery-address').value = '';
            document.getElementById('delivery-landmark').value = '';
            this.state.pointsDiscount = 0;
            this.state.currentLocation = null;
            this.state.mapReverseHint = '';
            this.destroyDeliveryPreviewMap();
            const mapBtn = document.getElementById('btn-map-loc');
            mapBtn.classList.remove('active');
            mapBtn.innerHTML = '<i class="fas fa-map-marked-alt"></i> <span id="map-btn-text" data-lang="map_pick_btn"></span>';
            this.updateTexts();

            setTimeout(() => {
                const profileBtn = document.querySelectorAll('.nav-item')[2];
                this.nav('profile', profileBtn);
            }, 400);
        } catch (error) {
            console.error('Order failed:', error);
            this.showToast('هەڵە! داواکاری نەچوو ❌');
            alert('هەڵەیەکی نەچاوەرکراو: ' + (error && error.message ? error.message : String(error)));
        } finally {
            this.state.checkoutInProgress = false;
        }
    },

    openVerifyModal(orderId) {
        this.state.verifyOrderId = orderId.toString();
        document.getElementById('verify-input').value = '';
        document.getElementById('verify-modal').style.display = 'flex';
        this.state.isSubmitting = false;
        document.getElementById('btn-submit-verify').disabled = false;
    },
    closeVerifyModal() { document.getElementById('verify-modal').style.display = 'none'; this.state.verifyOrderId = null; },
    
    async submitVerify() {
        if(this.state.isSubmitting) return;
        this.state.isSubmitting = true;
        document.getElementById('btn-submit-verify').disabled = true;

        const inputCode = document.getElementById('verify-input').value.trim();
        const orderId = this.state.verifyOrderId;
        const order = this.state.orders.find(o => String(o.id) === String(orderId));
        
        if (order && inputCode === order.code) {
            try {
                const { data: freshDoc } = await db.from('orders').select('*').eq('id', orderId).single();
                
                if(freshDoc) {
                    if(freshDoc.status === 'delivered') {
                        this.showToast("ئەڤ داواکاریە پێشتر هاتبو وەرگرتن! ❌");
                        this.closeVerifyModal();
                        return;
                    }
                    if(freshDoc.status !== 'approved') {
                        this.showToast("ئەڤ داواکاریە هێشتا نەهاتیە پەسەندکرن یان هاتیە هەلوەشاندن! ❌");
                        this.closeVerifyModal();
                        return;
                    }
                }

                await db.from('orders').update({ status: 'delivered' }).eq('id', orderId);
                
                if(order.earnedPoints && order.earnedPoints > 0) {
                     const userPhone = normalizeUserPhoneId(this.state.user.id || this.state.user.phone);
                     const { data: userDoc } = await db.from('users').select('points').eq('id', userPhone).single();
                     if(userDoc) {
                        await db.from('users').update({ points: userDoc.points + order.earnedPoints }).eq('id', userPhone);
                     }
                     this.state.user.points += order.earnedPoints;
                     this.saveUserLocally();
                     this.updateProfileUI();

                     this.showToast(`پیرۆزە! ${order.earnedPoints} خاڵ بۆ تە هاتنە زیادکرن 🌟`);
                } else {
                     this.showToast(translations[this.state.lang]['code_success']);
                }
                this.closeVerifyModal();
            } catch (err) { 
                this.showToast("هەڵە ل نوێکرنێ! ❌");
                this.state.isSubmitting = false;
                document.getElementById('btn-submit-verify').disabled = false;
            }
        } else {
            this.showToast(translations[this.state.lang]['wrong_code']);
            this.state.isSubmitting = false;
            document.getElementById('btn-submit-verify').disabled = false;
        }
    },

    /** لترتيب الشبكة: أعلى خصم (مكتبة أو تخفيض سعر الكتاب) أولاً */
    bookDiscountSortKey(b) {
        const lib = findLibraryByBookLibId(this.state.libraries, b.libId);
        const libPct = lib ? normalizeDiscountFraction(lib.discountPercent) : 0;
        const op = Number(b.originalPrice);
        const pr = Number(b.price);
        let bookPct = 0;
        if (op > pr && op > 0) bookPct = (op - pr) / op;
        return Math.max(libPct, bookPct);
    },

    sortBooksByDiscountDesc(books) {
        return [...books].sort((a, b) => {
            const kb = this.bookDiscountSortKey(b);
            const ka = this.bookDiscountSortKey(a);
            if (kb !== ka) return kb - ka;
            return String(a.title || '').localeCompare(String(b.title || ''), undefined, { sensitivity: 'base' });
        });
    },

    renderLibraries() {
        const con = document.getElementById('stories-list');
        const sorted = [...this.state.libraries].sort((a, b) => {
            const db = normalizeDiscountFraction(b.discountPercent);
            const da = normalizeDiscountFraction(a.discountPercent);
            if (db !== da) return db - da;
            return String(a.name || '').localeCompare(String(b.name || ''), undefined, { sensitivity: 'base' });
        });

        con.innerHTML = sorted.map(lib => {
            let freeBadge = '';
            if(lib.freeDeliveryLimit && lib.freeDeliveryLimit > 0) {
                let kVal = lib.freeDeliveryLimit / 1000;
                freeBadge = `<div class="lib-free-badge">Free > ${kVal}K</div>`;
            }
            const dFrac = normalizeDiscountFraction(lib.discountPercent);
            let discountBadge = '';
            if (dFrac > 0) {
                const p = Math.round(dFrac * 100);
                discountBadge = `<div class="lib-discount-badge"><span class="lib-discount-pct">${p}</span><span class="lib-discount-sym">%</span></div>`;
            }

            return `
            <div class="story-item" onclick="app.filterByLibrary('${lib.id}', this)">
                <div class="story-ring">
                    <img src="${lib.img}" class="story-img" onerror="this.src='${DEFAULT_IMG}'">
                    ${discountBadge}
                    ${freeBadge}
                </div>
                <div class="story-name">${lib.name}</div>
            </div>
        `}).join('');
    },

    filterByLibrary(libId, el) {
        document.querySelectorAll('.cat-chip').forEach(c => c.classList.remove('active'));
        const allChip = document.querySelector('#home-categories .cat-chip[data-filter="all"]');
        if (this.state.activeLibFilter === libId) {
            this.state.activeLibFilter = null;
            this.state.uiFilter = 'all';
            el.classList.remove('active-lib');
            if (allChip) allChip.classList.add('active');
            this.renderBooks(this.state.books);
        } else {
            this.state.activeLibFilter = libId;
            this.state.uiFilter = '_lib_';
            document.querySelectorAll('.story-item').forEach(s => s.classList.remove('active-lib'));
            el.classList.add('active-lib');
            const filtered = this.state.books.filter(b => sameLibId(b.libId, libId));
            this.renderBooks(filtered);
            const libName = findLibraryByBookLibId(this.state.libraries, libId)?.name || '';
            this.showToast(`پەرتووکێن: ${libName}`);
        }
    },

    openPreview() {
        const b = this.state.currentBook;
        if(b && b.previewImages && b.previewImages.length > 0) {
             const container = document.getElementById('preview-container');
             container.innerHTML = b.previewImages.map(src => `<img src="${src}" class="preview-page" loading="lazy" onerror="this.style.display='none'">`).join('');
             document.getElementById('preview-modal').style.display = 'block';
        } else {
            this.showToast("پێشاندانی نییە");
        }
    },
    closePreview() { document.getElementById('preview-modal').style.display = 'none'; },
    
    showToast(msg) {
        const container = document.getElementById('toast-container');
        const toast = document.createElement('div');
        toast.className = 'toast';
        toast.innerHTML = `<div class="toast-icon"><i class="fas fa-check"></i></div> <div>${msg}</div>`;
        if(msg.includes('⚠️') || msg.includes('❌')) { toast.querySelector('.toast-icon').classList.add('error'); toast.querySelector('.toast-icon').innerHTML = '<i class="fas fa-exclamation"></i>'; }
        container.appendChild(toast);
        requestAnimationFrame(() => toast.classList.add('show'));
        setTimeout(() => { toast.classList.remove('show'); setTimeout(() => toast.remove(), 300); }, 3000);
    },

    async applyCoupon() {
        const code = document.getElementById('coupon-input').value.trim().toUpperCase();
        const msg = document.getElementById('coupon-msg');
        const t = translations[this.state.lang] || translations['badini'];
        if(!code) return;
        try {
            const { data: doc, error } = await db.from('coupons').select('*').eq('id', code).maybeSingle();
            if (error) throw error;
            if (doc && doc.discount != null) {
                this.state.discount = normalizeDiscountFraction(doc.discount);
                const pct = Math.round(this.state.discount * 100);
                msg.innerText = t.coupon_applied.replace('%PCT%', String(pct));
                msg.style.color = "var(--success)";
            } else {
                this.state.discount = 0;
                msg.innerText = t.wrong_code;
                msg.style.color = "var(--danger)";
            }
        } catch (err) {
            console.error('applyCoupon', err);
            this.state.discount = 0;
            msg.innerText = t.login_db_error || "کێشە هەیە ❌";
            msg.style.color = "var(--danger)";
        }
        this.updateCartUI();
    },

    toggleTheme() {
        this.state.darkMode = !this.state.darkMode;
        if (this.state.darkMode) { document.body.setAttribute('data-theme', 'dark'); localStorage.setItem('theme_pro_max', 'dark'); } 
        else { document.body.removeAttribute('data-theme'); localStorage.setItem('theme_pro_max', 'light'); }
    },

    nav(screenId, el) {
        document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
        document.getElementById(screenId).classList.add('active');
        document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
        if(el) el.classList.add('active');
        window.scrollTo(0, 0);
        if(screenId === 'profile') { this.renderOrderHistory(); this.updateProfileUI(); }
    },

    renderBooks(list, opts = {}) {
        const grid = document.getElementById('book-grid');
        if(list.length === 0) {
             grid.innerHTML = `<p style="text-align:center; width:200%; padding:20px;">هیچ پەرتووکێک نەدۆزرایەوە.</p>`;
             return;
        }
        const rows = opts.preSorted ? list : this.sortBooksByDiscountDesc(list);
        grid.innerHTML = rows.map(b => {
            const isFav = this.state.favs.includes(b.id);
            const lib = findLibraryByBookLibId(this.state.libraries, b.libId);
            const libName = lib ? lib.name : "Library";
            
            let priceDisplay = Number(b.price).toLocaleString();
            let finalPrice = Number(b.price);
            let hasDiscount = false;
            let originalPriceDisplay = "";
            const libDiscFrac = lib ? normalizeDiscountFraction(lib.discountPercent) : 0;

            if(libDiscFrac > 0) {
                finalPrice = finalPrice - (finalPrice * libDiscFrac);
                priceDisplay = finalPrice.toLocaleString();
                originalPriceDisplay = Number(b.price).toLocaleString();
                hasDiscount = true;
            }
            
            let priceHtml = `<span class="price">${priceDisplay}</span>`;
            if(hasDiscount) {
                priceHtml = `<span class="price discount-price">${priceDisplay}</span>
                             <span class="old-price">${originalPriceDisplay}</span>`;
            } else if(b.originalPrice && Number(b.originalPrice) > Number(b.price)) {
                 priceHtml = `<span class="price discount-price">${Number(b.price).toLocaleString()}</span>
                             <span class="old-price">${Number(b.originalPrice).toLocaleString()}</span>`;
            }

            const opNum = Number(b.originalPrice);
            const prNum = Number(b.price);
            const bookSaleFrac = opNum > prNum && opNum > 0 ? (opNum - prNum) / opNum : 0;
            const cardDiscountFrac = Math.max(libDiscFrac, bookSaleFrac);
            const cardDiscountPill = cardDiscountFrac > 0
                ? `<div class="card-discount-badge" aria-hidden="true"><span>${Math.round(cardDiscountFrac * 100)}%</span></div>`
                : '';
            
            let wholesaleBadge = '';
            if(b.bulkQty) {
                wholesaleBadge = `<div class="wholesale-badge">داشکاندنا جوملە هەیە</div>`;
            }

            return `
            <div class="card">
                <div class="card-img-c" onclick="app.openModal(${b.id})">
                    <span class="card-badge">${b.cat || 'General'}</span>
                    ${cardDiscountPill}
                    <img src="${b.img}" loading="lazy" class="card-img" onerror="this.onerror=null;this.src='${DEFAULT_IMG}';">
                    <div class="lib-tag"><i class="fas fa-building"></i> ${libName}</div>
                </div>
                <div class="card-fav ${isFav ? 'active' : ''}" onclick="app.toggleFav(${b.id}, this)">
                    <i class="${isFav ? 'fas' : 'far'} fa-heart"></i>
                </div>
                <div class="card-body" onclick="app.openModal(${b.id})">
                    <div class="card-title">${b.title}</div>
                    <div class="card-author">${b.author}</div>
                    <div class="card-footer">
                        <div>${priceHtml}</div>
                        <div class="btn-add"><i class="fas fa-plus"></i></div>
                    </div>
                    ${wholesaleBadge}
                </div>
            </div>
        `}).join('');
    },

    toggleFav(id, btn) {
        const idx = this.state.favs.indexOf(id);
        if (idx > -1) {
            this.state.favs.splice(idx, 1);
            btn.classList.remove('active');
            btn.querySelector('i').classList.replace('fas', 'far');
        } else {
            this.state.favs.push(id);
            btn.classList.add('active');
            btn.querySelector('i').classList.replace('far', 'fas');
            this.showToast("هاتە زێدەکرن بۆ دڵخوازان ❤️");
        }
        localStorage.setItem('favs_pro_max', JSON.stringify(this.state.favs));
    },

    renderDynamicCategoryChips() {
        const container = document.getElementById('dynamic-category-chips');
        if (!container) return;
        const cats = this.state.categories || [];
        const esc = (t) => {
            const d = document.createElement('div');
            d.textContent = t;
            return d.innerHTML;
        };
        container.innerHTML = cats.map(c => {
            const safe = JSON.stringify(String(c));
            return `<div class="cat-chip" data-filter="${esc(c)}" onclick="app.filter(${safe}, this)">${esc(c)}</div>`;
        }).join('');
        this.restoreCategoryChipsActive();
    },

    restoreCategoryChipsActive() {
        const f = this.state.uiFilter || 'all';
        document.querySelectorAll('#home-categories .cat-chip').forEach(el => {
            const df = el.getAttribute('data-filter');
            if (f === '_lib_') el.classList.remove('active');
            else el.classList.toggle('active', df === f);
        });
    },

    filter(cat, el) {
        this.state.uiFilter = cat;
        this.state.activeLibFilter = null;
        document.querySelectorAll('.story-item').forEach(s => s.classList.remove('active-lib'));
        document.querySelectorAll('.cat-chip').forEach(c => c.classList.remove('active'));
        el.classList.add('active');
        
        if(cat === 'city') {
            const cityDiv = document.getElementById('city-filters');
            cityDiv.style.display = cityDiv.style.display === 'none' ? 'flex' : 'none';
            return; 
        } else {
            document.getElementById('city-filters').style.display = 'none';
        }

        if (cat === 'all') this.renderBooks(this.state.books);
        else if (cat === 'favorites') this.renderBooks(this.state.books.filter(b => this.state.favs.includes(b.id)));
        else if (cat === 'discounted') {
            const discountedBooks = this.state.books.filter(b => {
                const lib = findLibraryByBookLibId(this.state.libraries, b.libId);
                const libDisc = lib ? normalizeDiscountFraction(lib.discountPercent) : 0;
                return libDisc > 0 || (b.originalPrice && Number(b.originalPrice) > Number(b.price));
            });
            this.renderBooks(discountedBooks);
        }
        else this.renderBooks(this.state.books.filter(b => b.cat === cat));
    },

    filterCity(cityName) {
        const libIds = this.state.libraries.filter(l => l.city === cityName).map(l => String(l.id));
        const filtered = this.state.books.filter(b => libIds.includes(String(b.libId)));
        this.renderBooks(filtered);
        this.showToast(`پەرتووکخانێن: ${cityName}`);
    },

    openModal(id) {
        const b = this.state.books.find(x => String(x.id) === String(id));
        const lib = findLibraryByBookLibId(this.state.libraries, b.libId);
        this.state.currentBook = b;
        
        document.getElementById('m-img').src = b.img;
        document.getElementById('m-img').onerror = function() { this.src = DEFAULT_IMG; };
        document.getElementById('m-title').innerText = b.title;
        document.getElementById('m-cat').innerText = b.cat || 'General';
        document.getElementById('m-lib').innerText = lib ? lib.name : 'Library';
        document.getElementById('m-author').innerText = b.author;
        document.getElementById('m-desc').innerText = b.desc || 'هیچ زانیارییەک نییە.';
        
        let finalPrice = Number(b.price);
        const libDiscFrac = lib ? normalizeDiscountFraction(lib.discountPercent) : 0;
        if(libDiscFrac > 0) {
            finalPrice = finalPrice - (finalPrice * libDiscFrac);
        }
        document.getElementById('m-price').innerText = finalPrice.toLocaleString() + ' IQD';

        const pagesEl = document.getElementById('row-pages');
        if(b.pages) {
            pagesEl.style.display = 'flex';
            document.getElementById('m-pages').innerText = b.pages;
        } else {
            pagesEl.style.display = 'none';
        }

        const tahqiqEl = document.getElementById('row-tahqiq');
        if(b.tahqiq) {
            tahqiqEl.style.display = 'flex';
            document.getElementById('m-tahqiq').innerText = b.tahqiq;
        } else {
            tahqiqEl.style.display = 'none';
        }

        const paperEl = document.getElementById('row-paper');
        if(b.paper) {
            paperEl.style.display = 'flex';
            document.getElementById('m-paper').innerText = b.paper;
        } else {
            paperEl.style.display = 'none';
        }

        const volumesEl = document.getElementById('row-volumes');
        if(b.volumes) {
            volumesEl.style.display = 'flex';
            document.getElementById('m-volumes').innerText = b.volumes;
        } else {
            volumesEl.style.display = 'none';
        }
        
        const wsRow = document.getElementById('m-wholesale-row');
        if(b.bulkQty && b.bulkQty > 0) {
            wsRow.style.display = 'flex';
            document.getElementById('m-bulk-qty').innerText = b.bulkQty;
        } else {
            wsRow.style.display = 'none';
        }

        const deliveryRow = document.getElementById('m-delivery-row');
        if (lib && lib.freeDeliveryLimit && lib.freeDeliveryLimit > 0) {
            deliveryRow.style.display = 'flex';
            document.getElementById('m-free-limit').innerText = Number(lib.freeDeliveryLimit).toLocaleString();
        } else {
            deliveryRow.style.display = 'none'; 
        }

        const relatedContainer = document.getElementById('related-books-container');
        const relatedBooks = this.state.books.filter(book => book.id !== b.id && sameLibId(book.libId, b.libId) && (book.author === b.author || book.cat === b.cat));

        if(relatedBooks.length > 0) {
            document.querySelector('.related-books-section').style.display = 'block';
            relatedContainer.innerHTML = relatedBooks.map(rb => `<div class="related-card" onclick="app.openModal(${rb.id})"><img src="${rb.img}" class="related-img" loading="lazy" onerror="this.src='${DEFAULT_IMG}'"><div class="related-name">${rb.title}</div></div>`).join('');
        } else {
            document.querySelector('.related-books-section').style.display = 'none';
        }
        document.getElementById('product-modal').classList.add('open');
        const modalScroll = document.querySelector('#product-modal .modal-body-scroll');
        if (modalScroll) modalScroll.scrollTop = 0;
    },

    closeModal() { document.getElementById('product-modal').classList.remove('open'); },
    shareBook() {
        const b = this.state.currentBook;
        if(navigator.share) {
            navigator.share({ title: b.title, text: `بەرێخوە بدە ڤێ پەرتووکێ: ${b.title}`, url: window.location.href });
        } else { this.showToast("پارڤەکرن ل سەر ڤی ئامێری نینە"); }
    },

    addToCartFromModal() {
        const b = this.state.currentBook;
        
        if (this.state.cart.length > 0) {
            const firstItem = this.state.cart[0];
            if (!sameLibId(firstItem.libId, b.libId)) {
                const oldLib = findLibraryByBookLibId(this.state.libraries, firstItem.libId)?.name || "پەرتووکخانا دی";
                this.showToast(`⚠️ نابیت ژ دوو پەرتووکخانان پێکڤە بکڕی.\nسەبەتە یا تژیە ژ: ${oldLib}`);
                return; 
            }
        }

        const exist = this.state.cart.find(x => x.id === b.id);
        if (exist) exist.qty++; else this.state.cart.push({ ...b, qty: 1 });
        this.saveCart(); 
        this.closeModal(); 
        this.showToast("هاتە زێدەکرن بۆ سەبەتەیێ ✅");
    },

    saveCart() { localStorage.setItem('cart_pro_max', JSON.stringify(this.state.cart)); this.updateCartUI(); },

    updateCartUI() {
        if (this.state.dataLoaded && this.state.books.length > 0) {
            const originalCount = this.state.cart.length;
            this.state.cart = this.state.cart.map(item => {
                const originalBook = this.state.books.find(b => b.id === item.id);
                if (originalBook) {
                    return { ...item, price: originalBook.price, bulkPrice: originalBook.bulkPrice, bulkQty: originalBook.bulkQty, img: originalBook.img, title: originalBook.title };
                }
                return item;
            }).filter(item => this.state.books.find(b => b.id === item.id));
            if (this.state.cart.length !== originalCount) {
                this.showToast("هەندێک پەرتووک لە سەبەتەکەت لابران چونکە نەماون ⚠️");
                localStorage.setItem('cart_pro_max', JSON.stringify(this.state.cart));
            }
        }

        const count = this.state.cart.reduce((a, b) => a + b.qty, 0);
        document.getElementById('cart-count').innerText = count;
        document.getElementById('my-current-points').innerText = this.state.user ? (this.state.user.points || 0) : 0;

        const list = document.getElementById('cart-list');
        const t = translations[this.state.lang];
        let totalBooks = 0;
        
        let deliveryFee = 0;
        let freeLimit = 0; 
        
        const selectedCity = document.getElementById('delivery-city-select') ? document.getElementById('delivery-city-select').value : "";
        
        let libDiscount = 0;
        
        if (this.state.cart.length > 0) {
            const libId = this.state.cart[0].libId;
            const lib = findLibraryByBookLibId(this.state.libraries, libId);
            
            if (lib) {
                freeLimit = lib.freeDeliveryLimit || 0; 
                libDiscount = normalizeDiscountFraction(lib.discountPercent);

                if (selectedCity && lib.deliveryRates && lib.deliveryRates[selectedCity]) {
                    deliveryFee = lib.deliveryRates[selectedCity];
                } else if (selectedCity && lib.city === selectedCity) {
                    deliveryFee = lib.localPrice || 3000;
                } else if(selectedCity) {
                    deliveryFee = lib.foreignPrice || 5000; 
                } else {
                    deliveryFee = 0; 
                }
            } else {
                deliveryFee = 5000; 
            }
        }

        if (this.state.cart.length === 0) {
            list.innerHTML = `<p style="text-align:center; color:var(--text-light); margin-top:20px;">${t['empty_cart']}</p>`;
            this.state.discount = 0;
            this.state.deliveryFee = 0;
            document.getElementById('coupon-msg').innerText = '';
            document.getElementById('coupon-input').value = '';
        } else {
            list.innerHTML = this.state.cart.map(item => {
                let finalPrice = Number(item.price);
                if(libDiscount > 0) {
                     finalPrice = finalPrice - (finalPrice * libDiscount);
                }

                let isWholesale = false;
                if(item.bulkQty && item.qty >= item.bulkQty) {
                    finalPrice = Number(item.bulkPrice) || finalPrice; 
                    isWholesale = true;
                }
                const rowTotal = finalPrice * item.qty;
                totalBooks += rowTotal;
                return `
                    <div class="cart-item">
                        <img src="${item.img}" class="cart-img" onerror="this.onerror=null;this.src='${DEFAULT_IMG}';">
                        <div style="flex:1;">
                            <div style="font-weight:bold; color:var(--text-main);">${item.title}</div>
                            <div style="color:var(--primary);">
                                ${finalPrice.toLocaleString()} IQD
                                ${isWholesale ? '<span style="color:red; font-size:0.7rem;">(جوملە)</span>' : ''}
                            </div>
                        </div>
                        <div class="qty-control">
                            <div class="qty-btn" onclick="app.changeQty(${item.id}, -1)">-</div>
                            <span style="padding:0 5px; color:var(--text-main);">${item.qty}</span>
                            <div class="qty-btn" onclick="app.changeQty(${item.id}, 1)">+</div>
                        </div>
                    </div>
                `;
            }).join('');
        }
        
        if (this.state.cart.length > 0 && selectedCity) {
            if(freeLimit > 0 && totalBooks >= freeLimit) {
                deliveryFee = 0;
            }
        }
        this.state.deliveryFee = deliveryFee;

        let totalDiscountPercent = normalizeDiscountFraction(this.state.discount) + normalizeDiscountFraction(this.state.pointsDiscount);
        if (totalDiscountPercent > 1) totalDiscountPercent = 1;
        const discountAmount = totalBooks * totalDiscountPercent;
        const finalAmount = (totalBooks + this.state.deliveryFee) - discountAmount;

        document.getElementById('sub-total').innerText = totalBooks.toLocaleString() + ' IQD';
        document.getElementById('delivery-fee').innerText = this.state.deliveryFee.toLocaleString() + ' IQD';
        document.getElementById('discount-val').innerText = '-' + discountAmount.toLocaleString() + ' IQD';
        document.getElementById('final-total').innerText = finalAmount.toLocaleString() + ' IQD';
    },

    changeQty(id, delta) {
        const item = this.state.cart.find(x => x.id === id);
        if (item) {
            item.qty += delta;
            if (item.qty <= 0) this.state.cart = this.state.cart.filter(x => x.id !== id);
            this.saveCart();
        }
    },

    updateProfileUI() {
        const u = this.state.user;
        if(!u) return;
        document.getElementById('p-name-display').innerText = u.name;
        document.getElementById('p-phone-display').innerText = u.phone;
        document.getElementById('p-points-display').innerText = u.points || 0;
        
        document.getElementById('val-name').innerText = u.name;
        document.getElementById('val-phone').innerText = u.phone;
        document.getElementById('val-city').innerText = u.city || "--";
        document.getElementById('val-address').innerText = u.address;
        
        document.getElementById('inp-name').value = u.name;
        document.getElementById('inp-phone').value = u.phone;
        
        if(document.getElementById('inp-city').options.length > 0) {
            document.getElementById('inp-city').value = u.city || "Duhok";
        }
        document.getElementById('inp-address').value = u.address;
    },

    toggleEditMode() {
        this.state.isEditMode = !this.state.isEditMode;
        const icon = document.getElementById('edit-icon');
        const logoutBtn = document.getElementById('btn-logout-edit');
        if (this.state.isEditMode) { icon.className = 'fas fa-check'; logoutBtn.classList.remove('hidden'); } 
        else { icon.className = 'fas fa-edit'; logoutBtn.classList.add('hidden'); }
        document.querySelectorAll('.info-val').forEach(el => el.classList.toggle('hidden'));
        document.querySelectorAll('.edit-input').forEach(el => el.classList.toggle('hidden'));
        document.getElementById('save-btn-container').classList.toggle('hidden');
    },

    async saveProfileChanges() {
        const newName = document.getElementById('inp-name').value;
        const newAddress = document.getElementById('inp-address').value;
        const newCity = document.getElementById('inp-city').value;
        const currentPhone = this.state.user.phone; 
        if(newName && newAddress && newCity) {
            try {
                await db.from('users').update({ name: newName, address: newAddress, city: newCity }).eq('id', currentPhone);
                this.state.user.name = newName; this.state.user.address = newAddress; this.state.user.city = newCity;
                this.saveUserLocally(); this.toggleEditMode(); this.updateProfileUI(); this.showToast("زانیاری هاتنە نوێکرن ✅");
            } catch(err) { this.showToast("هەڵە هەیە ل نوێکرنێ! ❌"); }
        } else { this.showToast("نابێت خانە بەتاڵ بن ⚠️"); }
    }
};

app.init();