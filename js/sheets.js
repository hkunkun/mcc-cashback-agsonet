/**
 * Google Sheets Integration Module
 * Fetches and parses data from published Google Sheets
 */

// Google Sheets configuration
// Users should replace this with their own published sheet URL
const SHEETS_CONFIG = {
    // Base URL for the published sheet (CSV export)
    // Format: https://docs.google.com/spreadsheets/d/{SHEET_ID}/gviz/tq?tqx=out:csv&sheet={SHEET_NAME}
    baseUrl: '',
    sheetId: '', // Will be set by user
    sheets: {
        cards: 'cards',
        cashback_rates: 'cashback_rates',
        merchants: 'merchants'
    }
};

// Cached data
let cachedData = {
    cards: null,
    cashbackRates: null,
    merchants: null,
    lastFetch: null
};

// Cache duration (5 minutes)
const CACHE_DURATION = 5 * 60 * 1000;

/**
 * Configure the Google Sheets connection
 * @param {string} sheetId - The Google Sheet ID from the URL
 */
function configureSheets(sheetId) {
    SHEETS_CONFIG.sheetId = sheetId;
    SHEETS_CONFIG.baseUrl = `https://docs.google.com/spreadsheets/d/${sheetId}/gviz/tq?tqx=out:csv&sheet=`;
}

/**
 * Parse CSV text into array of objects
 * @param {string} csvText - Raw CSV text
 * @returns {Array} Array of row objects with headers as keys
 */
function parseCSV(csvText) {
    const lines = csvText.trim().split('\n');
    if (lines.length < 2) return [];

    // Parse header row
    const headers = parseCSVLine(lines[0]);

    // Parse data rows
    const data = [];
    for (let i = 1; i < lines.length; i++) {
        const values = parseCSVLine(lines[i]);
        if (values.length === headers.length) {
            const row = {};
            headers.forEach((header, index) => {
                row[header.trim()] = values[index].trim();
            });
            data.push(row);
        }
    }

    return data;
}

/**
 * Parse a single CSV line handling quoted values
 * @param {string} line - CSV line
 * @returns {Array} Array of values
 */
function parseCSVLine(line) {
    const values = [];
    let current = '';
    let inQuotes = false;

    for (let i = 0; i < line.length; i++) {
        const char = line[i];
        const nextChar = line[i + 1];

        if (char === '"') {
            if (inQuotes && nextChar === '"') {
                current += '"';
                i++; // Skip next quote
            } else {
                inQuotes = !inQuotes;
            }
        } else if (char === ',' && !inQuotes) {
            values.push(current);
            current = '';
        } else {
            current += char;
        }
    }
    values.push(current);

    return values;
}

/**
 * Fetch data from a specific sheet
 * @param {string} sheetName - Name of the sheet to fetch
 * @returns {Promise<Array>} Parsed data from the sheet
 */
async function fetchSheet(sheetName) {
    if (!SHEETS_CONFIG.sheetId) {
        throw new Error('Sheet ID not configured. Call configureSheets(sheetId) first.');
    }

    const url = SHEETS_CONFIG.baseUrl + encodeURIComponent(sheetName);

    try {
        const response = await fetch(url);
        if (!response.ok) {
            throw new Error(`Failed to fetch sheet: ${response.status}`);
        }
        const csvText = await response.text();
        return parseCSV(csvText);
    } catch (error) {
        console.error(`Error fetching sheet "${sheetName}":`, error);
        throw error;
    }
}

/**
 * Fetch all data from Google Sheets
 * @param {boolean} forceRefresh - Force refresh even if cache is valid
 * @returns {Promise<object>} Object containing all sheet data
 */
async function fetchAllData(forceRefresh = false) {
    // Check cache validity
    if (!forceRefresh && cachedData.lastFetch) {
        const cacheAge = Date.now() - cachedData.lastFetch;
        if (cacheAge < CACHE_DURATION && cachedData.cards) {
            return {
                cards: cachedData.cards,
                cashbackRates: cachedData.cashbackRates,
                merchants: cachedData.merchants
            };
        }
    }

    // Fetch all sheets in parallel
    const [cards, cashbackRates, merchants] = await Promise.all([
        fetchSheet(SHEETS_CONFIG.sheets.cards),
        fetchSheet(SHEETS_CONFIG.sheets.cashback_rates),
        fetchSheet(SHEETS_CONFIG.sheets.merchants)
    ]);

    // Process and cache data
    cachedData = {
        cards: processCards(cards),
        cashbackRates: processCashbackRates(cashbackRates),
        merchants: processMerchants(merchants),
        lastFetch: Date.now()
    };

    return {
        cards: cachedData.cards,
        cashbackRates: cachedData.cashbackRates,
        merchants: cachedData.merchants
    };
}

/**
 * Process cards data
 * @param {Array} rawCards - Raw cards data from sheet
 * @returns {Map} Map of card_id to card data
 */
function processCards(rawCards) {
    const cardsMap = new Map();

    rawCards.forEach(card => {
        cardsMap.set(card.card_id, {
            id: card.card_id,
            name_vi: card.name_vi || card.name,
            name_en: card.name_en || card.name,
            bank: card.bank,
            annualFee: parseInt(card.annual_fee) || 0,
            thumbnail: card.thumbnail_url || '',
            notes_vi: card.notes_vi || '',
            notes_en: card.notes_en || ''
        });
    });

    return cardsMap;
}

/**
 * Process cashback rates data
 * @param {Array} rawRates - Raw cashback rates from sheet
 * @returns {Array} Processed cashback rates
 */
function processCashbackRates(rawRates) {
    return rawRates.map(rate => ({
        cardId: rate.card_id,
        category_vi: rate.category_vi || rate.category,
        category_en: rate.category_en || rate.category,
        mccCodes: (rate.mcc_codes || '').split(',').map(c => c.trim()).filter(c => c),
        cashbackPercent: parseFloat(rate.cashback_percent) || 0,
        conditions_vi: rate.conditions_vi || '',
        conditions_en: rate.conditions_en || ''
    }));
}

/**
 * Process merchants data
 * @param {Array} rawMerchants - Raw merchants data from sheet
 * @returns {Array} Processed merchants with MCC mappings
 */
function processMerchants(rawMerchants) {
    return rawMerchants.map(merchant => ({
        name: merchant.merchant_name,
        mccCode: merchant.mcc_code,
        aliases: (merchant.aliases || '').split(',').map(a => a.trim().toLowerCase()).filter(a => a)
    }));
}

/**
 * Get cached cards
 * @returns {Map|null} Cached cards map
 */
function getCachedCards() {
    return cachedData.cards;
}

/**
 * Get cached cashback rates
 * @returns {Array|null} Cached cashback rates
 */
function getCachedCashbackRates() {
    return cachedData.cashbackRates;
}

/**
 * Get cached merchants
 * @returns {Array|null} Cached merchants
 */
function getCachedMerchants() {
    return cachedData.merchants;
}

/**
 * Clear cached data
 */
function clearCache() {
    cachedData = {
        cards: null,
        cashbackRates: null,
        merchants: null,
        lastFetch: null
    };
}

// Export for module usage
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        configureSheets,
        fetchAllData,
        fetchSheet,
        getCachedCards,
        getCachedCashbackRates,
        getCachedMerchants,
        clearCache
    };
}
