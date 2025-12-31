/**
 * Internationalization (i18n) Module
 * Handles Vietnamese (default) and English translations
 */

const TRANSLATIONS = {
    vi: {
        app_title: "Tra cứu Cashback",
        search_placeholder: "Nhập mã MCC hoặc tên merchant...",
        search_hint: "Ví dụ: 5411, Grab, nhà hàng...",
        loading: "Đang tải dữ liệu...",
        error_loading: "Không thể tải dữ liệu. Vui lòng thử lại.",
        retry: "Thử lại",
        empty_search: "Nhập từ khóa để tìm kiếm thẻ cashback phù hợp",
        no_results: "Không tìm thấy kết quả phù hợp",
        results_found: "{count} thẻ phù hợp",
        results_one: "1 thẻ phù hợp",
        category_label: "Danh mục",
        annual_fee: "Phí thường niên",
        annual_fee_free: "Miễn phí",
        annual_fee_value: "{amount} VNĐ/năm",
        cashback: "Hoàn tiền",
        conditions: "Điều kiện",
        mcc_codes: "Mã MCC",
        footer_text: "Dữ liệu được cập nhật từ Google Sheets",
        card_details: "Chi tiết thẻ",
        bank: "Ngân hàng",
        category: "Danh mục"
    },
    en: {
        app_title: "Cashback Lookup",
        search_placeholder: "Enter MCC code or merchant name...",
        search_hint: "Example: 5411, Grab, restaurant...",
        loading: "Loading data...",
        error_loading: "Failed to load data. Please try again.",
        retry: "Retry",
        empty_search: "Enter a keyword to find matching cashback cards",
        no_results: "No matching results found",
        results_found: "{count} cards found",
        results_one: "1 card found",
        category_label: "Category",
        annual_fee: "Annual Fee",
        annual_fee_free: "Free",
        annual_fee_value: "{amount} VND/year",
        cashback: "Cashback",
        conditions: "Conditions",
        mcc_codes: "MCC Codes",
        footer_text: "Data updated from Google Sheets",
        card_details: "Card Details",
        bank: "Bank",
        category: "Category"
    }
};

// Current language (default: Vietnamese)
let currentLang = localStorage.getItem('mcc_cashback_lang') || 'vi';

/**
 * Get translation for a key
 * @param {string} key - Translation key
 * @param {object} params - Optional parameters for interpolation
 * @returns {string} Translated text
 */
function t(key, params = {}) {
    let text = TRANSLATIONS[currentLang]?.[key] || TRANSLATIONS['vi'][key] || key;

    // Replace placeholders like {count} with actual values
    for (const [param, value] of Object.entries(params)) {
        text = text.replace(`{${param}}`, value);
    }

    return text;
}

/**
 * Get current language
 * @returns {string} Current language code
 */
function getCurrentLang() {
    return currentLang;
}

/**
 * Set language and update UI
 * @param {string} lang - Language code ('vi' or 'en')
 */
function setLang(lang) {
    if (!TRANSLATIONS[lang]) return;

    currentLang = lang;
    localStorage.setItem('mcc_cashback_lang', lang);

    // Update all elements with data-i18n attribute
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        el.textContent = t(key);
    });

    // Update all placeholders with data-i18n-placeholder attribute
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
        const key = el.getAttribute('data-i18n-placeholder');
        el.placeholder = t(key);
    });

    // Update language toggle button
    const langToggle = document.getElementById('langToggle');
    if (langToggle) {
        langToggle.querySelector('.lang-current').textContent = lang.toUpperCase();
    }

    // Update HTML lang attribute
    document.documentElement.lang = lang;

    // Dispatch custom event for other components to react
    window.dispatchEvent(new CustomEvent('langchange', { detail: { lang } }));
}

/**
 * Toggle between Vietnamese and English
 */
function toggleLang() {
    setLang(currentLang === 'vi' ? 'en' : 'vi');
}

/**
 * Initialize i18n - call this on page load
 */
function initI18n() {
    // Set initial language from localStorage or default to 'vi'
    setLang(currentLang);

    // Setup language toggle button
    const langToggle = document.getElementById('langToggle');
    if (langToggle) {
        langToggle.addEventListener('click', toggleLang);
    }
}

// Export for module usage
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { t, getCurrentLang, setLang, toggleLang, initI18n, TRANSLATIONS };
}
