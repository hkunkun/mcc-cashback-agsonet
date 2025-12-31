/**
 * MCC Database - Pre-populated Merchant Category Codes
 * Contains common MCC codes with Vietnamese and English descriptions
 */

const MCC_DATABASE = {
    // ===== Groceries & Supermarkets =====
    "5411": {
        category_vi: "Siêu thị & Cửa hàng tạp hóa",
        category_en: "Grocery Stores & Supermarkets",
        description_vi: "Siêu thị, cửa hàng thực phẩm",
        description_en: "Supermarkets, grocery stores",
        merchants: ["VinMart", "Co.opmart", "Big C", "Lotte Mart", "AEON", "Mega Market", "WinMart", "Bách hóa xanh"]
    },
    "5422": {
        category_vi: "Cửa hàng thịt",
        category_en: "Meat Shops",
        description_vi: "Cửa hàng thịt tươi sống",
        description_en: "Fresh meat stores",
        merchants: ["Meat Deli", "Meat Plus"]
    },
    "5441": {
        category_vi: "Cửa hàng bánh kẹo",
        category_en: "Candy & Confectionery",
        description_vi: "Bánh kẹo, đồ ngọt",
        description_en: "Candy, sweets, confectionery",
        merchants: []
    },
    "5451": {
        category_vi: "Cửa hàng sữa",
        category_en: "Dairy Stores",
        description_vi: "Sữa và sản phẩm từ sữa",
        description_en: "Dairy products",
        merchants: ["TH True Milk", "Vinamilk"]
    },
    "5462": {
        category_vi: "Tiệm bánh",
        category_en: "Bakeries",
        description_vi: "Bánh mì, bánh ngọt",
        description_en: "Bread, pastries",
        merchants: ["Paris Baguette", "Tous Les Jours", "ABC Bakery"]
    },

    // ===== Dining & Restaurants =====
    "5812": {
        category_vi: "Nhà hàng",
        category_en: "Restaurants",
        description_vi: "Nhà hàng, quán ăn",
        description_en: "Restaurants, dining establishments",
        merchants: ["Golden Gate", "Redsun", "Pizza Hut", "KFC", "McDonald's", "Lotteria", "Jollibee"]
    },
    "5813": {
        category_vi: "Quán bar",
        category_en: "Bars & Lounges",
        description_vi: "Quán bar, pub",
        description_en: "Bars, pubs, drinking places",
        merchants: []
    },
    "5814": {
        category_vi: "Đồ ăn nhanh",
        category_en: "Fast Food",
        description_vi: "Cửa hàng thức ăn nhanh",
        description_en: "Fast food restaurants",
        merchants: ["KFC", "McDonald's", "Lotteria", "Jollibee", "Burger King", "Popeyes"]
    },

    // ===== Cafes =====
    "5811": {
        category_vi: "Cung cấp thực phẩm",
        category_en: "Caterers",
        description_vi: "Dịch vụ cung cấp thực phẩm",
        description_en: "Catering services",
        merchants: []
    },
    "5499": {
        category_vi: "Cửa hàng thực phẩm khác",
        category_en: "Misc Food Stores",
        description_vi: "Cửa hàng thực phẩm tổng hợp",
        description_en: "Miscellaneous food stores",
        merchants: []
    },

    // ===== Gas & Fuel =====
    "5541": {
        category_vi: "Trạm xăng",
        category_en: "Gas Stations",
        description_vi: "Trạm xăng dầu",
        description_en: "Service stations, gas stations",
        merchants: ["Petrolimex", "PV Oil", "Shell", "Esso"]
    },
    "5542": {
        category_vi: "Trạm xăng tự động",
        category_en: "Automated Gas Stations",
        description_vi: "Trạm xăng tự phục vụ",
        description_en: "Automated fuel dispensers",
        merchants: []
    },

    // ===== Transportation =====
    "4121": {
        category_vi: "Taxi & Xe công nghệ",
        category_en: "Taxi & Rideshare",
        description_vi: "Taxi, Grab, Be, xe công nghệ",
        description_en: "Taxicabs, limousines, rideshare",
        merchants: ["Grab", "Be", "Gojek", "Xanh SM", "Mai Linh", "Vinasun"]
    },
    "4131": {
        category_vi: "Xe buýt",
        category_en: "Bus Lines",
        description_vi: "Xe buýt, xe khách",
        description_en: "Bus lines, coaches",
        merchants: []
    },
    "4111": {
        category_vi: "Giao thông công cộng",
        category_en: "Local Transportation",
        description_vi: "Phương tiện giao thông địa phương",
        description_en: "Local and suburban transit",
        merchants: ["Metro", "BRT"]
    },
    "4112": {
        category_vi: "Đường sắt",
        category_en: "Railways",
        description_vi: "Tàu hỏa, đường sắt",
        description_en: "Passenger railways",
        merchants: ["Vietnam Railways"]
    },

    // ===== Airlines =====
    "4511": {
        category_vi: "Hàng không",
        category_en: "Airlines",
        description_vi: "Vé máy bay, hãng hàng không",
        description_en: "Airlines, air carriers",
        merchants: ["Vietnam Airlines", "VietJet Air", "Bamboo Airways", "Pacific Airlines"]
    },
    "3000": {
        category_vi: "Hàng không (United)",
        category_en: "United Airlines",
        description_vi: "United Airlines",
        description_en: "United Airlines",
        merchants: ["United Airlines"]
    },

    // ===== Hotels & Accommodation =====
    "7011": {
        category_vi: "Khách sạn",
        category_en: "Hotels & Resorts",
        description_vi: "Khách sạn, resort, nhà nghỉ",
        description_en: "Hotels, motels, resorts",
        merchants: ["Vinpearl", "Mường Thanh", "Marriott", "Hilton", "InterContinental"]
    },
    "7012": {
        category_vi: "Nhà nghỉ",
        category_en: "Timeshares",
        description_vi: "Nhà nghỉ, timeshare",
        description_en: "Timeshare properties",
        merchants: []
    },

    // ===== Online Shopping =====
    "5262": {
        category_vi: "Mua sắm trực tuyến",
        category_en: "Online Shopping",
        description_vi: "Thương mại điện tử",
        description_en: "E-commerce, marketplaces",
        merchants: ["Shopee", "Lazada", "Tiki", "Amazon", "Sendo"]
    },
    "5310": {
        category_vi: "Cửa hàng giảm giá",
        category_en: "Discount Stores",
        description_vi: "Cửa hàng bán lẻ giảm giá",
        description_en: "Discount stores",
        merchants: []
    },
    "5311": {
        category_vi: "Cửa hàng bách hóa",
        category_en: "Department Stores",
        description_vi: "Trung tâm thương mại, bách hóa",
        description_en: "Department stores",
        merchants: ["Vincom", "Takashimaya", "Aeon Mall"]
    },

    // ===== Electronics =====
    "5732": {
        category_vi: "Điện tử",
        category_en: "Electronics",
        description_vi: "Cửa hàng điện tử, điện máy",
        description_en: "Electronics stores",
        merchants: ["Thế Giới Di Động", "Điện Máy Xanh", "FPT Shop", "CellphoneS", "Nguyễn Kim"]
    },
    "5734": {
        category_vi: "Máy tính & Phần mềm",
        category_en: "Computer & Software",
        description_vi: "Máy tính, phần mềm",
        description_en: "Computer hardware and software",
        merchants: ["Phong Vũ", "An Phát Computer"]
    },

    // ===== Entertainment =====
    "7832": {
        category_vi: "Rạp chiếu phim",
        category_en: "Movie Theaters",
        description_vi: "Rạp phim, cinema",
        description_en: "Motion picture theaters",
        merchants: ["CGV", "Lotte Cinema", "Galaxy Cinema", "BHD Star", "Mega GS"]
    },
    "7922": {
        category_vi: "Vé sự kiện",
        category_en: "Ticket Agencies",
        description_vi: "Vé ca nhạc, sự kiện",
        description_en: "Theatrical producers, ticket agencies",
        merchants: ["Ticketbox", "Eventbrite"]
    },
    "7941": {
        category_vi: "Sự kiện thể thao",
        category_en: "Sports Events",
        description_vi: "Vé thể thao, câu lạc bộ",
        description_en: "Athletic fields, sports clubs",
        merchants: []
    },
    "7994": {
        category_vi: "Trò chơi điện tử",
        category_en: "Video Games",
        description_vi: "Quán game, arcade",
        description_en: "Video game arcades",
        merchants: []
    },
    "7995": {
        category_vi: "Cá cược & Xổ số",
        category_en: "Gambling & Lottery",
        description_vi: "Xổ số, cá cược",
        description_en: "Betting, lottery, gambling",
        merchants: ["Vietlott"]
    },

    // ===== Healthcare =====
    "5912": {
        category_vi: "Nhà thuốc",
        category_en: "Pharmacies",
        description_vi: "Nhà thuốc, dược phẩm",
        description_en: "Drug stores, pharmacies",
        merchants: ["Long Châu", "Pharmacity", "An Khang", "Guardian"]
    },
    "8011": {
        category_vi: "Bác sĩ",
        category_en: "Doctors",
        description_vi: "Phòng khám bác sĩ",
        description_en: "Doctors, physicians",
        merchants: []
    },
    "8021": {
        category_vi: "Nha khoa",
        category_en: "Dentists",
        description_vi: "Phòng khám nha khoa",
        description_en: "Dentists, orthodontists",
        merchants: []
    },
    "8062": {
        category_vi: "Bệnh viện",
        category_en: "Hospitals",
        description_vi: "Bệnh viện, trung tâm y tế",
        description_en: "Hospitals",
        merchants: ["Vinmec", "FV Hospital"]
    },

    // ===== Education =====
    "8211": {
        category_vi: "Trường học",
        category_en: "Schools",
        description_vi: "Trường học, giáo dục",
        description_en: "Schools, educational services",
        merchants: []
    },
    "8220": {
        category_vi: "Đại học",
        category_en: "Universities",
        description_vi: "Đại học, cao đẳng",
        description_en: "Colleges, universities",
        merchants: []
    },
    "8299": {
        category_vi: "Dịch vụ giáo dục",
        category_en: "Educational Services",
        description_vi: "Trung tâm đào tạo",
        description_en: "Educational services",
        merchants: ["VUS", "IELTS Fighter", "Apax English"]
    },

    // ===== Utilities & Bills =====
    "4900": {
        category_vi: "Tiện ích",
        category_en: "Utilities",
        description_vi: "Điện, nước, gas",
        description_en: "Electric, gas, water utilities",
        merchants: ["EVN", "Saigon Water"]
    },
    "4812": {
        category_vi: "Viễn thông",
        category_en: "Telecom Equipment",
        description_vi: "Thiết bị viễn thông",
        description_en: "Telecommunication equipment",
        merchants: []
    },
    "4814": {
        category_vi: "Dịch vụ điện thoại",
        category_en: "Telecom Services",
        description_vi: "Dịch vụ điện thoại, mạng",
        description_en: "Telephone services",
        merchants: ["Viettel", "Mobifone", "Vinaphone", "Vietnamobile"]
    },
    "4816": {
        category_vi: "Dịch vụ mạng",
        category_en: "Computer Network",
        description_vi: "Dịch vụ internet, mạng máy tính",
        description_en: "Computer network services",
        merchants: ["FPT Telecom", "VNPT", "Viettel"]
    },

    // ===== Fashion & Clothing =====
    "5611": {
        category_vi: "Quần áo nam",
        category_en: "Men's Clothing",
        description_vi: "Thời trang nam",
        description_en: "Men's clothing stores",
        merchants: []
    },
    "5621": {
        category_vi: "Quần áo nữ",
        category_en: "Women's Clothing",
        description_vi: "Thời trang nữ",
        description_en: "Women's clothing stores",
        merchants: []
    },
    "5651": {
        category_vi: "Thời trang gia đình",
        category_en: "Family Clothing",
        description_vi: "Thời trang cho cả gia đình",
        description_en: "Family clothing stores",
        merchants: ["Uniqlo", "H&M", "Zara", "Canifa", "Routine"]
    },
    "5661": {
        category_vi: "Giày dép",
        category_en: "Shoe Stores",
        description_vi: "Cửa hàng giày dép",
        description_en: "Shoe stores",
        merchants: ["Juno", "Biti's", "Vascara"]
    },

    // ===== Beauty & Personal Care =====
    "5977": {
        category_vi: "Mỹ phẩm",
        category_en: "Cosmetics",
        description_vi: "Mỹ phẩm, làm đẹp",
        description_en: "Cosmetics stores",
        merchants: ["The Face Shop", "Innisfree", "Guardian"]
    },
    "7230": {
        category_vi: "Salon tóc",
        category_en: "Beauty Salons",
        description_vi: "Tiệm làm tóc, spa",
        description_en: "Beauty and barber shops",
        merchants: ["30Shine", "Tóc Đẹp"]
    },
    "7298": {
        category_vi: "Spa & Massage",
        category_en: "Health & Spa",
        description_vi: "Spa, massage, sức khỏe",
        description_en: "Health and beauty spas",
        merchants: []
    },

    // ===== Insurance & Financial =====
    "6300": {
        category_vi: "Bảo hiểm",
        category_en: "Insurance",
        description_vi: "Dịch vụ bảo hiểm",
        description_en: "Insurance services",
        merchants: ["Prudential", "Manulife", "Dai-ichi Life", "Bảo Việt"]
    },
    "6011": {
        category_vi: "ATM & Ngân hàng",
        category_en: "Financial Institutions",
        description_vi: "Dịch vụ ngân hàng, ATM",
        description_en: "Financial institution services, ATM",
        merchants: []
    },

    // ===== Sports & Fitness =====
    "5941": {
        category_vi: "Đồ thể thao",
        category_en: "Sporting Goods",
        description_vi: "Cửa hàng đồ thể thao",
        description_en: "Sporting goods stores",
        merchants: ["Decathlon", "Supersports"]
    },
    "7941": {
        category_vi: "Câu lạc bộ thể thao",
        category_en: "Sports Clubs",
        description_vi: "Phòng gym, câu lạc bộ",
        description_en: "Sports clubs, athletic fields",
        merchants: ["California Fitness", "Citigym"]
    },

    // ===== Home & Furniture =====
    "5712": {
        category_vi: "Nội thất",
        category_en: "Furniture",
        description_vi: "Cửa hàng nội thất",
        description_en: "Furniture stores",
        merchants: ["IKEA", "Nội thất Hòa Phát"]
    },
    "5719": {
        category_vi: "Đồ gia dụng",
        category_en: "Home Accessories",
        description_vi: "Đồ trang trí nhà cửa",
        description_en: "Home furnishing stores",
        merchants: []
    },
    "5200": {
        category_vi: "Vật liệu xây dựng",
        category_en: "Home Supply",
        description_vi: "Vật liệu xây dựng, sửa nhà",
        description_en: "Home supply warehouse stores",
        merchants: []
    },

    // ===== Subscription Services =====
    "5815": {
        category_vi: "Dịch vụ số",
        category_en: "Digital Goods",
        description_vi: "Nhạc, video, sách điện tử",
        description_en: "Digital goods: audio, video, books",
        merchants: ["Spotify", "Netflix", "Apple Music"]
    },
    "5816": {
        category_vi: "Trò chơi số",
        category_en: "Digital Games",
        description_vi: "Game online, ứng dụng",
        description_en: "Digital games",
        merchants: ["Steam", "PlayStation Store", "App Store", "Google Play"]
    },
    "5817": {
        category_vi: "Ứng dụng số",
        category_en: "Digital Apps",
        description_vi: "Phần mềm, ứng dụng",
        description_en: "Digital applications",
        merchants: []
    },
    "5818": {
        category_vi: "Thị trường số",
        category_en: "Digital Marketplace",
        description_vi: "Nền tảng số đa dạng",
        description_en: "Large digital goods merchants",
        merchants: []
    }
};

/**
 * Get MCC info by code
 * @param {string} mccCode - The MCC code to look up
 * @returns {object|null} MCC data or null if not found
 */
function getMCCByCode(mccCode) {
    return MCC_DATABASE[mccCode] || null;
}

/**
 * Search MCC codes by keyword (category or description)
 * @param {string} keyword - Search keyword
 * @param {string} lang - Language code ('vi' or 'en')
 * @returns {Array} Array of matching MCC entries with codes
 */
function searchMCCByKeyword(keyword, lang = 'vi') {
    const results = [];
    const searchTerm = keyword.toLowerCase();

    for (const [code, data] of Object.entries(MCC_DATABASE)) {
        const category = lang === 'vi' ? data.category_vi : data.category_en;
        const description = lang === 'vi' ? data.description_vi : data.description_en;
        const merchantsStr = data.merchants.join(' ').toLowerCase();

        if (
            category.toLowerCase().includes(searchTerm) ||
            description.toLowerCase().includes(searchTerm) ||
            merchantsStr.includes(searchTerm) ||
            code.includes(searchTerm)
        ) {
            results.push({ code, ...data });
        }
    }

    return results;
}

/**
 * Find MCC code by merchant name
 * @param {string} merchantName - Merchant name to search
 * @returns {Array} Array of matching MCC entries with codes
 */
function findMCCByMerchant(merchantName) {
    const results = [];
    const searchTerm = merchantName.toLowerCase();

    for (const [code, data] of Object.entries(MCC_DATABASE)) {
        const matchingMerchants = data.merchants.filter(m =>
            m.toLowerCase().includes(searchTerm)
        );

        if (matchingMerchants.length > 0) {
            results.push({ code, ...data, matchedMerchants: matchingMerchants });
        }
    }

    return results;
}

/**
 * Get all MCC codes
 * @returns {Array} Array of all MCC entries with codes
 */
function getAllMCCCodes() {
    return Object.entries(MCC_DATABASE).map(([code, data]) => ({
        code,
        ...data
    }));
}

// Export for module usage
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { MCC_DATABASE, getMCCByCode, searchMCCByKeyword, findMCCByMerchant, getAllMCCCodes };
}
