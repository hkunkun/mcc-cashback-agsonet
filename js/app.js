/**
 * Main Application Module
 * Initializes the app and handles user interactions
 */

// Configuration - Replace with your Google Sheet ID
const GOOGLE_SHEET_ID = 'YOUR_SHEET_ID_HERE';

// Debounce timer for search
let searchDebounceTimer = null;
const DEBOUNCE_DELAY = 300;

/**
 * Initialize the application
 */
async function initApp() {
    // Initialize i18n
    initI18n();

    // Setup event listeners
    setupEventListeners();

    // Check if using demo mode (no sheet configured)
    if (GOOGLE_SHEET_ID === 'YOUR_SHEET_ID_HERE') {
        console.log('Demo mode: Using sample data. Configure GOOGLE_SHEET_ID for real data.');
        loadSampleData();
        showEmptyState();
        return;
    }

    // Configure and fetch data from Google Sheets
    try {
        showLoadingState();
        configureSheets(GOOGLE_SHEET_ID);
        await fetchAllData();
        showEmptyState();
    } catch (error) {
        console.error('Failed to load data:', error);
        showErrorState();
    }
}

/**
 * Setup all event listeners
 */
function setupEventListeners() {
    const searchInput = document.getElementById('searchInput');
    const searchClear = document.getElementById('searchClear');
    const retryBtn = document.getElementById('retryBtn');

    // Search input with debounce
    searchInput.addEventListener('input', (e) => {
        const query = e.target.value.trim();

        // Show/hide clear button
        searchClear.classList.toggle('visible', query.length > 0);

        // Debounce search
        clearTimeout(searchDebounceTimer);
        searchDebounceTimer = setTimeout(() => {
            if (query.length === 0) {
                showEmptyState();
            } else {
                performSearch(query);
            }
        }, DEBOUNCE_DELAY);
    });

    // Clear button
    searchClear.addEventListener('click', () => {
        searchInput.value = '';
        searchClear.classList.remove('visible');
        showEmptyState();
        searchInput.focus();
    });

    // Retry button
    retryBtn.addEventListener('click', async () => {
        try {
            showLoadingState();
            await fetchAllData(true);
            showEmptyState();
        } catch (error) {
            showErrorState();
        }
    });

    // Re-render results on language change
    window.addEventListener('langchange', () => {
        const searchInput = document.getElementById('searchInput');
        const query = searchInput.value.trim();
        if (query.length > 0) {
            performSearch(query);
        }
    });
}

/**
 * Perform search and render results
 * @param {string} query - Search query
 */
function performSearch(query) {
    const results = searchCards(query);
    renderResults(results);
}

/**
 * Load sample data for demo/testing
 */
function loadSampleData() {
    // Create sample cards
    const sampleCards = new Map([
        ['card1', { id: 'card1', name_vi: 'VIB Cashback', name_en: 'VIB Cashback', bank: 'VIB', annualFee: 0, thumbnail: '', notes_vi: '', notes_en: '' }],
        ['card2', { id: 'card2', name_vi: 'Techcombank Visa Platinum', name_en: 'Techcombank Visa Platinum', bank: 'Techcombank', annualFee: 499000, thumbnail: '', notes_vi: '', notes_en: '' }],
        ['card3', { id: 'card3', name_vi: 'TPBank EVO', name_en: 'TPBank EVO', bank: 'TPBank', annualFee: 0, thumbnail: '', notes_vi: '', notes_en: '' }],
        ['card4', { id: 'card4', name_vi: 'HSBC Visa Platinum', name_en: 'HSBC Visa Platinum', bank: 'HSBC', annualFee: 1000000, thumbnail: '', notes_vi: '', notes_en: '' }],
        ['card5', { id: 'card5', name_vi: 'Vietcombank Cashback Plus', name_en: 'Vietcombank Cashback Plus', bank: 'Vietcombank', annualFee: 299000, thumbnail: '', notes_vi: '', notes_en: '' }]
    ]);

    // Sample cashback rates
    const sampleRates = [
        { cardId: 'card1', category_vi: 'Mua sắm trực tuyến', category_en: 'Online Shopping', mccCodes: ['5262', '5311'], cashbackPercent: 5, conditions_vi: 'Tối đa 500k/tháng', conditions_en: 'Max 500k/month' },
        { cardId: 'card1', category_vi: 'Ăn uống', category_en: 'Dining', mccCodes: ['5812', '5813', '5814'], cashbackPercent: 3, conditions_vi: '', conditions_en: '' },
        { cardId: 'card2', category_vi: 'Taxi & Xe công nghệ', category_en: 'Taxi & Rideshare', mccCodes: ['4121'], cashbackPercent: 10, conditions_vi: 'Áp dụng Grab, Be', conditions_en: 'Applies to Grab, Be' },
        { cardId: 'card2', category_vi: 'Xăng dầu', category_en: 'Gas Station', mccCodes: ['5541', '5542'], cashbackPercent: 5, conditions_vi: '', conditions_en: '' },
        { cardId: 'card3', category_vi: 'Siêu thị', category_en: 'Grocery', mccCodes: ['5411', '5422'], cashbackPercent: 8, conditions_vi: 'Online mua tại app', conditions_en: 'Online via app' },
        { cardId: 'card3', category_vi: 'Ăn uống', category_en: 'Dining', mccCodes: ['5812', '5813', '5814'], cashbackPercent: 5, conditions_vi: '', conditions_en: '' },
        { cardId: 'card4', category_vi: 'Du lịch & Khách sạn', category_en: 'Travel & Hotels', mccCodes: ['4511', '7011', '3000'], cashbackPercent: 6, conditions_vi: '', conditions_en: '' },
        { cardId: 'card4', category_vi: 'Mua sắm trực tuyến', category_en: 'Online Shopping', mccCodes: ['5262', '5311'], cashbackPercent: 3, conditions_vi: '', conditions_en: '' },
        { cardId: 'card5', category_vi: 'Tất cả giao dịch', category_en: 'All Transactions', mccCodes: ['5411', '5812', '5262', '4121', '5541'], cashbackPercent: 1.5, conditions_vi: 'Không giới hạn', conditions_en: 'Unlimited' }
    ];

    // Sample merchants
    const sampleMerchants = [
        { name: 'Grab', mccCode: '4121', aliases: ['grabfood', 'grabcar'] },
        { name: 'Shopee', mccCode: '5262', aliases: ['shopeefood'] },
        { name: 'Lazada', mccCode: '5262', aliases: [] },
        { name: 'Tiki', mccCode: '5262', aliases: [] }
    ];

    // Inject into cache (accessing internal cache)
    if (typeof window !== 'undefined') {
        window._sampleCards = sampleCards;
        window._sampleRates = sampleRates;
        window._sampleMerchants = sampleMerchants;

        // Override getCached functions for demo
        window.getCachedCards = () => window._sampleCards;
        window.getCachedCashbackRates = () => window._sampleRates;
        window.getCachedMerchants = () => window._sampleMerchants;
    }
}

// Initialize app when DOM is ready
document.addEventListener('DOMContentLoaded', initApp);
