export const STORE_NAME = "Men's Store";
export const WHATSAPP_NUMBER = "201023039921";
export const PHONE_DISPLAY = "+20 10 23039921";
export const LOCATION = "دمياط";
export const FACEBOOK_URL =
    "https://www.facebook.com/as.store4?rdid=ra7ggtutQXSpSJ7H&share_url=https%3A%2F%2Fwww.facebook.com%2Fshare%2F1D2J4YntUZ%2F#";

// رابط الموقع المنشور (لو غيرت مكان الرفع غيّر الرابط ده)
export const SITE_URL = "https://mostafaramy1.github.io/mens-store/";

// صفحة لكل منتج فيها صورته، عشان واتساب يعرض الصورة في الرسالة
export const productLink = (id) => `${SITE_URL}p/${id}.html`;

export const whatsappLink =(text = "") =>
    `https://wa.me/${WHATSAPP_NUMBER}${text ? `?text=${encodeURIComponent(text)}` : ""}`;

export const CATEGORY_LABELS = {
    all: "الكل",
    watches: "ساعات",
    wallets: "محافظ",
    belts: "أحزمة",
    handbags: "شنط",
    trending: "أحدث الصيحات",
    favorites: "المفضلة",
};

// روابط النافبار والقائمة الجانبية
export const NAV_LINKS = ["trending", "belts", "wallets", "watches", "all"];

// أزرار الفلترة أعلى المنتجات
export const FILTERS = ["all", "watches", "wallets", "belts", "handbags"];

export const formatPrice = (price) => `${price} ج.م`;
