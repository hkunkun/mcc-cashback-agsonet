/**
 * Search Module - Handles MCC/merchant search and results display
 */

function searchCards(query) {
    if (!query || query.trim().length === 0) return [];

    const searchTerm = query.trim().toLowerCase();
    const lang = getCurrentLang();
    const cards = getCachedCards();
    const cashbackRates = getCachedCashbackRates();
    const sheetMerchants = getCachedMerchants();

    if (!cards || !cashbackRates) return [];

    const matchingMCCs = new Set();
    let matchedCategory = null;

    // Check if query is MCC code
    if (/^\d{4}$/.test(searchTerm)) {
        matchingMCCs.add(searchTerm);
        const mccInfo = getMCCByCode(searchTerm);
        if (mccInfo) matchedCategory = lang === 'vi' ? mccInfo.category_vi : mccInfo.category_en;
    }

    // Search MCC database
    searchMCCByKeyword(searchTerm, lang).forEach(mcc => {
        matchingMCCs.add(mcc.code);
        if (!matchedCategory) matchedCategory = lang === 'vi' ? mcc.category_vi : mcc.category_en;
    });

    findMCCByMerchant(searchTerm).forEach(mcc => {
        matchingMCCs.add(mcc.code);
        if (!matchedCategory) matchedCategory = lang === 'vi' ? mcc.category_vi : mcc.category_en;
    });

    // Search sheet merchants
    if (sheetMerchants) {
        sheetMerchants.forEach(m => {
            if (m.name.toLowerCase().includes(searchTerm) || m.aliases.some(a => a.includes(searchTerm))) {
                matchingMCCs.add(m.mccCode);
            }
        });
    }

    if (matchingMCCs.size === 0) return { results: [], category: null };

    // Find matching cards
    const cardResults = [];
    cashbackRates.forEach(rate => {
        if (rate.mccCodes.some(mcc => matchingMCCs.has(mcc)) && rate.cashbackPercent > 0) {
            const card = cards.get(rate.cardId);
            if (card) {
                cardResults.push({
                    card, cashbackPercent: rate.cashbackPercent,
                    category_vi: rate.category_vi, category_en: rate.category_en,
                    conditions_vi: rate.conditions_vi, conditions_en: rate.conditions_en
                });
            }
        }
    });

    // Sort: highest cashback, then lowest fee
    cardResults.sort((a, b) => b.cashbackPercent !== a.cashbackPercent
        ? b.cashbackPercent - a.cashbackPercent : a.card.annualFee - b.card.annualFee);

    return { results: cardResults, category: matchedCategory };
}

function renderResults(searchResult) {
    const { results, category } = searchResult;
    const lang = getCurrentLang();

    const states = ['loadingState', 'errorState', 'emptyState', 'noResultsState', 'resultsContainer'];
    states.forEach(id => document.getElementById(id).classList.add('hidden'));

    if (results.length === 0) {
        document.getElementById('noResultsState').classList.remove('hidden');
        return;
    }

    document.getElementById('resultsCount').textContent = results.length === 1
        ? t('results_one') : t('results_found', { count: results.length });
    document.getElementById('resultsCategory').textContent = category || '';
    document.getElementById('cardsList').innerHTML = results.map(r => renderCardItem(r, lang)).join('');
    document.getElementById('resultsContainer').classList.remove('hidden');
}

function renderCardItem(result, lang) {
    const { card, cashbackPercent, category_vi, category_en, conditions_vi, conditions_en } = result;
    const cardName = lang === 'vi' ? card.name_vi : card.name_en;
    const category = lang === 'vi' ? category_vi : category_en;
    const conditions = lang === 'vi' ? conditions_vi : conditions_en;
    const annualFeeText = card.annualFee === 0 ? t('annual_fee_free') : t('annual_fee_value', { amount: formatNumber(card.annualFee) });
    const thumb = card.thumbnail || `data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="80" height="50"><rect fill="#374151" width="80" height="50" rx="4"/></svg>')}`;

    return `<div class="card-item">
        <div class="card-header">
            <img class="card-thumbnail" src="${escapeHtml(thumb)}" alt="${escapeHtml(cardName)}" onerror="this.src='data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="80" height="50"><rect fill="#374151" width="80" height="50" rx="4"/></svg>')}'">
            <div class="card-info"><h3 class="card-name">${escapeHtml(cardName)}</h3><p class="card-bank">${escapeHtml(card.bank)}</p></div>
            <div class="card-cashback"><span class="cashback-rate">${cashbackPercent}%</span><span class="cashback-label">${t('cashback')}</span></div>
        </div>
        <div class="card-details">
            <div class="detail-item"><span class="detail-label">${t('category')}</span><span class="detail-value">${escapeHtml(category)}</span></div>
            <div class="detail-item"><span class="detail-label">${t('annual_fee')}</span><span class="detail-value">${annualFeeText}</span></div>
        </div>
        ${conditions ? `<div class="card-conditions"><p class="conditions-text"><strong>${t('conditions')}:</strong> ${escapeHtml(conditions)}</p></div>` : ''}
    </div>`;
}

function showEmptyState() {
    ['loadingState', 'errorState', 'noResultsState', 'resultsContainer'].forEach(id => document.getElementById(id).classList.add('hidden'));
    document.getElementById('emptyState').classList.remove('hidden');
}

function showLoadingState() {
    ['emptyState', 'errorState', 'noResultsState', 'resultsContainer'].forEach(id => document.getElementById(id).classList.add('hidden'));
    document.getElementById('loadingState').classList.remove('hidden');
}

function showErrorState() {
    ['loadingState', 'emptyState', 'noResultsState', 'resultsContainer'].forEach(id => document.getElementById(id).classList.add('hidden'));
    document.getElementById('errorState').classList.remove('hidden');
}

function formatNumber(num) { return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ','); }
function escapeHtml(text) { if (!text) return ''; const d = document.createElement('div'); d.textContent = text; return d.innerHTML; }
