# MCC Cashback Lookup

A lightweight, mobile-first website for finding the best credit card cashback rates by MCC code or merchant name.

## Features

- 🔍 Search by MCC code or merchant name
- 💳 View cards sorted by cashback rate and annual fee
- 🌐 Bilingual support (Vietnamese/English)
- 📱 Mobile-first responsive design
- 📊 Google Sheets integration for easy data management
- ⚡ Ultra-lightweight - fast on mobile data

## Quick Start

### Demo Mode (No Setup Required)

```bash
cd mcc-cashback-agsonet
python3 -m http.server 8000
# Open http://localhost:8000
```

The app will run with sample data.

### Connect Your Google Sheet

1. Create a Google Sheet with 3 tabs: `cards`, `cashback_rates`, `merchants`
2. Publish to web: **File → Share → Publish to web** (CSV format)
3. Copy your Sheet ID from the URL
4. Edit `js/app.js` line 7 and replace `YOUR_SHEET_ID_HERE`

See the full setup guide in the [walkthrough](docs/walkthrough.md).

## Google Sheets Structure

**Tab: cards**
| card_id | name_vi | name_en | bank | annual_fee | thumbnail_url | notes_vi | notes_en |
|---------|---------|---------|------|------------|---------------|----------|----------|

**Tab: cashback_rates**
| card_id | category_vi | category_en | mcc_codes | cashback_percent | conditions_vi | conditions_en |
|---------|-------------|-------------|-----------|------------------|---------------|---------------|

**Tab: merchants**
| merchant_name | mcc_code | aliases |
|---------------|----------|---------|

## Tech Stack

- Pure HTML/CSS/JavaScript (no frameworks)
- Google Sheets API for data
- Mobile-first responsive design
- Dark theme optimized for OLED screens

## MCC Database

Pre-populated with 50+ common MCC codes including:
- Groceries (5411)
- Dining (5812, 5814)
- Gas Stations (5541)
- Online Shopping (5262)
- Transportation (4121 - Grab, Be)
- And many more...

## Deployment

Deploy to any static hosting service:
- GitHub Pages
- Vercel
- Netlify
- Cloudflare Pages

## License

MIT
