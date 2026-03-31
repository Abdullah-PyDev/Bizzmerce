export type Language = 'en' | 'ur';

export const translations = {
  en: {
    nav: {
      features: "Features",
      solutions: "Solutions",
      pricing: "Pricing",
      resources: "Resources",
      login: "Log in",
      getStarted: "Get Started"
    },
    hero: {
      badge: "Now in Private Beta",
      headline: "Launch, manage, and grow your business — all in one.",
      subheadline: "Bizzmerce simplifies e-commerce for Pakistani entrepreneurs. Everything you need to scale, from store builder to local payments like EasyPaisa & Raast.",
      ctaPrimary: "Get Started Free",
      ctaSecondary: "View Demo"
    },
    problem: {
      badge: "The Challenge",
      headline: "E-commerce shouldn't be this hard.",
      p1: "No online presence",
      p2: "Complex tools",
      p3: "Payment & delivery issues",
      solutionHeadline: "One platform.",
      solutionSubheadline: "Total control.",
      solutionDesc: "Bizzmerce replaces your fragmented tech stack with a single, unified engine designed for the modern entrepreneur.",
      features: ['Unified Dashboard', 'Local Payments', 'Smart Logistics', 'AI Analytics']
    },
    features: {
      headline: "Engineered for Excellence",
      subheadline: "We've obsessed over every detail so you can focus on what matters: your customers.",
      items: [
        { title: "Instant Store Builder", desc: "Launch a professional, high-converting storefront in minutes with our intuitive drag-and-drop editor." },
        { title: "Local Payments", desc: "Seamlessly integrate JazzCash, EasyPaisa, and Raast. Accept payments from anyone, anywhere." },
        { title: "Smart Analytics", desc: "Gain deep insights into your business performance with real-time data and AI-driven predictions." },
        { title: "Delivery Integration", desc: "Automated shipping labels and real-time tracking with top local and international logistics partners." },
        { title: "Mobile First", desc: "Manage your entire business from your pocket. Our mobile app is as powerful as the desktop experience." },
        { title: "Enterprise Security", desc: "Bank-grade encryption and fraud protection keep your data and your customers' transactions safe." }
      ]
    },
    solutions: {
      headline: "Everything You Need to Scale",
      subheadline: "A complete ecosystem designed to handle the complexities of modern commerce.",
      learnMore: "Learn More",
      items: [
        { title: "Fashion & Apparel", desc: "Manage sizes, colors, and collections with ease. Beautiful galleries for your designs." },
        { title: "Electronics", desc: "Detailed specs, warranty tracking, and serial number management." },
        { title: "Groceries", desc: "Inventory alerts, local delivery zones, and subscription models." }
      ]
    },
    pricing: {
      headline: "Simple, transparent pricing.",
      subheadline: "Choose the plan that's right for your business growth. All prices in PKR.",
      tiers: [
        { name: "Starter", price: "Rs. 3,000", desc: "Perfect for new entrepreneurs.", features: ["1 Storefront", "Basic Store Builder", "Local Payments", "Basic Support"] },
        { name: "Professional", price: "Rs. 7,500", desc: "For growing businesses.", features: ["Up to 5 Stores", "Advanced Themes", "WhatsApp/FB Selling", "Inventory Reports", "Analytics"] },
        { name: "Enterprise", price: "Rs. 15,000", desc: "For large scale operations.", features: ["Unlimited Stores", "Dedicated Rep", "Priority Support", "Custom Integrations", "Advanced CRM"] }
      ]
    },
    resources: {
      headline: "Everything you need to succeed.",
      subheadline: "Learn from the best and grow your business with our resources.",
      items: [
        { title: "Bizzmerce Academy", desc: "Free courses on digital marketing and e-commerce strategy." },
        { title: "Help Center", desc: "Detailed guides and documentation for every feature." },
        { title: "Community", desc: "Connect with other entrepreneurs and share your journey." }
      ]
    },
    uvp: {
      headline: "Built for simplicity.",
      subheadline: "Designed for growth.",
      desc: "Everything you need to launch and scale your digital empire, without the technical overhead or complexity.",
      fast: "Fast",
      secure: "Secure",
      global: "Global"
    },
    social: {
      onboarded: "Businesses Onboarded",
      volume: "Processed Volume",
      uptime: "Platform Uptime"
    },
    cta: {
      headline: "Start your digital business journey today.",
      desc: "Join thousands of successful entrepreneurs who trust Bizzmerce to power their commerce.",
      button: "Launch Your Store Now",
      note: "No credit card required. 14-day free trial."
    },
    footer: {
      desc: "The all-in-one engagement platform for modern commerce. Built for growth, designed for simplicity.",
      product: "Product",
      company: "Company",
      connect: "Connect",
      rights: "© 2026 Bizzmerce Inc. All rights reserved.",
      status: "System Status: Operational"
    },
    modals: {
      getStarted: {
        title: "Create your account",
        desc: "Join the future of commerce in Pakistan.",
        name: "Full Name",
        email: "Email Address",
        store: "Store Name",
        submit: "Create My Store",
        success: "Welcome aboard! Redirecting to your dashboard..."
      },
      demo: {
        title: "Platform Walkthrough",
        desc: "See how Bizzmerce powers your growth."
      }
    }
  },
  ur: {
    nav: {
      features: "خصوصیات",
      solutions: "حل",
      pricing: "قیمتیں",
      resources: "وسائل",
      login: "لاگ ان",
      getStarted: "شروع کریں"
    },
    hero: {
      badge: "اب پرائیویٹ بیٹا میں",
      headline: "اپنا کاروبار شروع کریں، سنبھالیں اور بڑھائیں — سب ایک ہی جگہ۔",
      subheadline: "بزمرس پاکستانی کاروباری افراد کے لیے ای کامرس کو آسان بناتا ہے۔ اسٹور بلڈر سے لے کر ایزی پیسہ اور راست جیسی مقامی ادائیگیوں تک، وہ سب کچھ جو آپ کو ترقی کے لیے چاہیے۔",
      ctaPrimary: "مفت شروع کریں",
      ctaSecondary: "ڈیمو دیکھیں"
    },
    problem: {
      badge: "چیلنج",
      headline: "ای کامرس اتنا مشکل نہیں ہونا چاہیے۔",
      p1: "آن لائن موجودگی کا نہ ہونا",
      p2: "پیچیدہ اوزار",
      p3: "ادائیگی اور ترسیل کے مسائل",
      solutionHeadline: "ایک پلیٹ فارم۔",
      solutionSubheadline: "مکمل کنٹرول۔",
      solutionDesc: "بزمرس آپ کے بکھرے ہوئے ٹولز کو ایک واحد، متحد انجن سے بدل دیتا ہے جو جدید کاروباری شخص کے لیے ڈیزائن کیا گیا ہے۔",
      features: ['متحد ڈیش بورڈ', 'مقامی ادائیگیاں', 'سمارٹ لاجسٹکس', 'اے آئی اینالیٹکس']
    },
    features: {
      headline: "بہترین کارکردگی کے لیے تیار کردہ",
      subheadline: "ہم نے ہر تفصیل پر توجہ دی ہے تاکہ آپ اپنے صارفین پر توجہ مرکوز کر سکیں۔",
      items: [
        { title: "فوری اسٹور بلڈر", desc: "ہمارے بدیہی ڈریگ اینڈ ڈراپ ایڈیٹر کے ساتھ منٹوں میں ایک پیشہ ور اسٹور فرنٹ لانچ کریں۔" },
        { title: "مقامی ادائیگیاں", desc: "جاز کیش، ایزی پیسہ، اور راست کو بغیر کسی رکاوٹ کے مربوط کریں۔ کہیں سے بھی ادائیگیاں قبول کریں۔" },
        { title: "سمارٹ اینالیٹکس", desc: "ریئل ٹائم ڈیٹا اور اے آئی کی پیش گوئیوں کے ساتھ اپنے کاروبار کی کارکردگی کے بارے میں گہری معلومات حاصل کریں۔" },
        { title: "ڈیلیوری انٹیگریشن", desc: "ٹاپ مقامی اور بین الاقوامی لاجسٹک پارٹنرز کے ساتھ خودکار شپنگ لیبلز اور ریئل ٹائم ٹریکنگ۔" },
        { title: "پہلے موبائل", desc: "اپنا پورا کاروبار اپنی جیب سے سنبھالیں۔ ہماری موبائل ایپ ڈیسک ٹاپ کی طرح طاقتور ہے۔" },
        { title: "انٹرپرائز سیکیورٹی", desc: "بینک گریڈ انکرپشن اور فراڈ پروٹیکشن آپ کے ڈیٹا اور صارفین کے لین دین کو محفوظ رکھتی ہے۔" }
      ]
    },
    solutions: {
      headline: "اسکیل کرنے کے لیے آپ کو ہر چیز کی ضرورت ہے",
      subheadline: "جدید تجارت کی پیچیدگیوں کو سنبھالنے کے لیے ڈیزائن کیا گیا ایک مکمل ماحولیاتی نظام۔",
      learnMore: "مزید جانیں",
      items: [
        { title: "فیشن اور ملبوسات", desc: "سائز، رنگ اور مجموعوں کو آسانی سے منظم کریں۔ آپ کے ڈیزائن کے لیے خوبصورت گیلریاں۔" },
        { title: "الیکٹرانکس", desc: "تفصیلی وضاحتیں، وارنٹی ٹریکنگ، اور سیریل نمبر مینجمنٹ۔" },
        { title: "کریانہ", desc: "انوینٹری الرٹس، مقامی ترسیل کے زونز، اور سبسکرپشن ماڈلز۔" }
      ]
    },
    pricing: {
      headline: "سادہ، شفاف قیمتیں۔",
      subheadline: "اپنے کاروبار کی ترقی کے لیے صحیح منصوبہ منتخب کریں۔ تمام قیمتیں پاکستانی روپوں میں ہیں۔",
      tiers: [
        { name: "اسٹارٹر", price: "3,000 روپے", desc: "نئے کاروباری افراد کے لیے بہترین۔", features: ["1 اسٹور فرنٹ", "بنیادی اسٹور بلڈر", "مقامی ادائیگیاں", "بنیادی سپورٹ"] },
        { name: "پیشہ ورانہ", price: "7,500 روپے", desc: "بڑھتے ہوئے کاروباروں کے لیے۔", features: ["5 اسٹورز تک", "ایڈوانسڈ تھیمز", "واٹس ایپ/فیس بک سیلنگ", "انوینٹری رپورٹس", "اینالیٹکس"] },
        { name: "انٹرپرائز", price: "15,000 روپے", desc: "بڑے پیمانے پر آپریشنز کے لیے۔", features: ["لامحدود اسٹورز", "سرشار نمائندہ", "ترجیحی سپورٹ", "کسٹم انٹیگریشنز", "ایڈوانسڈ CRM"] }
      ]
    },
    resources: {
      headline: "وہ سب کچھ جو آپ کو کامیابی کے لیے چاہیے۔",
      subheadline: "بہترین سے سیکھیں اور ہمارے وسائل کے ساتھ اپنا کاروبار بڑھائیں۔",
      items: [
        { title: "بزمرس اکیڈمی", desc: "ڈیجیٹل مارکیٹنگ اور ای کامرس حکمت عملی پر مفت کورسز۔" },
        { title: "ہیلپ سینٹر", desc: "ہر خصوصیت کے لیے تفصیلی گائیڈز اور دستاویزات۔" },
        { title: "کمیونٹی", desc: "دوسرے کاروباری افراد سے جڑیں اور اپنا سفر شیئر کریں۔" }
      ]
    },
    uvp: {
      headline: "سادگی کے لیے بنایا گیا۔",
      subheadline: "ترقی کے لیے ڈیزائن کیا گیا۔",
      desc: "وہ سب کچھ جو آپ کو اپنی ڈیجیٹل سلطنت شروع کرنے اور بڑھانے کے لیے چاہیے، بغیر کسی تکنیکی پیچیدگی کے۔",
      fast: "تیز",
      secure: "محفوظ",
      global: "عالمی"
    },
    social: {
      onboarded: "کاروبار شامل ہوئے",
      volume: "پراسیس شدہ حجم",
      uptime: "پلیٹ فارم اپ ٹائم"
    },
    cta: {
      headline: "آج ہی اپنا ڈیجیٹل کاروباری سفر شروع کریں۔",
      desc: "ان ہزاروں کامیاب کاروباری افراد میں شامل ہوں جو اپنے کاروبار کے لیے بزمرس پر بھروسہ کرتے ہیں۔",
      button: "ابھی اپنا اسٹور لانچ کریں",
      note: "کریڈٹ کارڈ کی ضرورت نہیں۔ 14 دن کا مفت ٹرائل۔"
    },
    footer: {
      desc: "جدید تجارت کے لیے سب ایک ہی جگہ پر انگیجمنٹ پلیٹ فارم۔ ترقی کے لیے بنایا گیا، سادگی کے لیے ڈیزائن کیا گیا۔",
      product: "پروڈکٹ",
      company: "کمپنی",
      connect: "رابطہ کریں",
      rights: "© 2026 بزمرس انکارپوریٹڈ۔ جملہ حقوق محفوظ ہیں۔",
      status: "سسٹم کی حیثیت: فعال"
    },
    modals: {
      getStarted: {
        title: "اپنا اکاؤنٹ بنائیں",
        desc: "پاکستان میں تجارت کے مستقبل میں شامل ہوں۔",
        name: "پورا نام",
        email: "ای میل ایڈریس",
        store: "اسٹور کا نام",
        submit: "میرا اسٹور بنائیں",
        success: "خوش آمدید! آپ کے ڈیش بورڈ پر منتقل کیا جا رہا ہے..."
      },
      demo: {
        title: "پلیٹ فارم کا جائزہ",
        desc: "دیکھیں کہ بزمرس آپ کی ترقی میں کیسے مدد کرتا ہے۔"
      }
    }
  }
};
