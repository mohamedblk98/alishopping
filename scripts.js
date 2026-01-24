// القاموس اللغوي الشامل
const i18n = {
    ar: {
        "nav-home": "الرئيسية", "nav-products": "المنتجات", "nav-contact": "اتصل بنا",
        "hero-title": "مرحباً بكم في Ali Shopping", "hero-desc": "أفضل المنتجات العالمية بجودة استثنائية.",
        "products-title": "منتجاتنا المختارة", 
        "p1-name": "كاميرا فورية للأطفال", "p2-name": "حقيبة ظهر للأطفال بيكسل آرت", "p3-name": "سماعات ترجمة تايمكيتل",
        "p4-name": "مجفف شعر بدون شفرات", "p5-name": "مروحة محمولة رقمية",
        "contact-title": "اتصل بنا", "contact-desc": "نحن هنا للإجابة على استفساراتكم.",
        "send-btn": "إرسال", "rights": "جميع الحقوق محفوظة",
        "ph-name": "الاسم الكامل", "ph-msg": "رسالتك...", "next-lang": "English 🇺🇸",
        "follow-us": "تابعنا على",
        "feat-shipping": "توصيل سريع لكل الولايات", "feat-quality": "منتجات أصلية 100%", "feat-support": "دعم فني متواصل"
    },
    en: {
        "nav-home": "Home", "nav-products": "Products", "nav-contact": "Contact",
        "hero-title": "Welcome to Ali Shopping", "hero-desc": "Best global products with exceptional quality.",
        "products-title": "Our Selection",
        "p1-name": "Kids Instant Camera", "p2-name": "Pixel Art Backpack", "p3-name": "Timekettle Translator Earbuds",
        "p4-name": "Leafless Hair Dryer", "p5-name": "Rechargeable Digital Fan",
        "contact-title": "Contact Us", "contact-desc": "We are here to answer your questions.",
        "send-btn": "Send", "rights": "All rights reserved",
        "ph-name": "Full Name", "ph-msg": "Your message...", "next-lang": "Français 🇫🇷",
        "follow-us": "Follow Us",
        "feat-shipping": "Fast Shipping", "feat-quality": "100% Original", "feat-support": "24/7 Support"
    },
    fr: {
        "nav-home": "Accueil", "nav-products": "Produits", "nav-contact": "Contact",
        "hero-title": "Bienvenue chez Ali Shopping", "hero-desc": "Meilleurs produits mondiaux avec une qualité exceptionnelle.",
        "products-title": "Notre Sélection",
        "p1-name": "Appareil photo enfants", "p2-name": "Sac à dos Pixel Art", "p3-name": "Écouteurs Timekettle",
        "p4-name": "Sèche-cheveux sans pales", "p5-name": "Ventilateur numérique portable",
        "contact-title": "Contactez-nous", "contact-desc": "Nous sommes là pour vous répondre.",
        "send-btn": "Envoyer", "rights": "Tous droits réservés",
        "ph-name": "Nom complet", "ph-msg": "Votre message...", "next-lang": "العربية AR",
        "follow-us": "Suivez-nous",
        "feat-shipping": "Livraison Rapide", "feat-quality": "100% Original", "feat-support": "Support 24/7"
    }
};

let currentLangIdx = 0;
const langs = ['ar', 'en', 'fr'];

// وظيفة تبديل اللغة
document.getElementById('lang-btn').addEventListener('click', function() {
    currentLangIdx = (currentLangIdx + 1) % langs.length;
    const lang = langs[currentLangIdx];
    const data = i18n[lang];

    document.getElementById('main-html').dir = (lang === 'ar' ? 'rtl' : 'ltr');
    document.getElementById('main-html').lang = lang;

    document.querySelectorAll('[data-key]').forEach(el => {
        const key = el.getAttribute('data-key');
        if (data[key]) el.innerText = data[key];
    });

    document.querySelectorAll('[data-placeholder]').forEach(el => {
        const key = el.getAttribute('data-placeholder');
        if (data[key]) el.placeholder = data[key];
    });

    this.innerText = data["next-lang"];
});

// وظيفة الوضع الليلي
document.getElementById('dark-mode-toggle').addEventListener('click', function() {
    document.body.classList.toggle('dark-theme');
    this.innerText = document.body.classList.contains('dark-theme') ? '☀️' : '🌙';
});
translations.ar["follow-us"] = "تابعنا على منصاتنا";
translations.en["follow-us"] = "Follow us on social media";
translations.fr["follow-us"] = "Suivez-nous sur les réseaux";

// كود إضافي لجعل زر الواتساب يرسل اسم المنتج عند الضغط على "طلب"
document.querySelector('.buy-now-btn').addEventListener('click', function() {
    let pName = document.getElementById('modal-title').innerText;
    let url = `https://wa.me/213550000000?text=${encodeURIComponent('أريد طلب المنتج التالي: ' + pName)}`;
    window.open(url, '_blank');
});