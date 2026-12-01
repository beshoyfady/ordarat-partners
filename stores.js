// بيانات المتاجر ونسب الخصم لتطبيق أوردرات (Ordarat)
window.APP_INFO = {
  name: "أوردرات — Ordarat",
  badge: "لوجو التطبيق الرسمي",
  subtitle: "الهوية البصرية الرسمية للتطبيق — متاح للمعاينة والتحميل بالجودة الأصلية الكاملة",
  image: "ordarat-logo.jpg"
};

window.PARTNER_STORES = [
  // === الصفحة 1 (العمود الأيمن) ===
  { id: 1, name: "A-Class", subtitle: "Restaurant & Cafe", category: "مطاعم وكافيهات", image: "logo (62).jpg", discount: 10 },
  { id: 2, name: "Spacca", subtitle: "Restaurant and Cafe", category: "مطاعم وكافيهات", image: "logo (61).jpg", discount: 7 },
  { id: 3, name: "Plan B", subtitle: "Food & Drinks", category: "مطاعم وكافيهات", image: "logo (11).jpg", discount: 5 },
  { id: 4, name: "بابجي تشيكن", subtitle: "PUBG Chicken", category: "مطاعم وكافيهات", image: "logo (22).jpg", discount: null },
  { id: 5, name: "برانشز", subtitle: "Branches Lounge & Oriental Food", category: "مطاعم وكافيهات", image: "logo (47).jpg", discount: 7 },
  { id: 6, name: "قلعة دمشق", subtitle: "مأكولات سورية", category: "مطاعم وكافيهات", image: "logo (46).jpg", discount: 5 },
  { id: 7, name: "ZAD", subtitle: "Cafe & Restaurant", category: "مطاعم وكافيهات", image: "1795885654437-9128214521582856496942441.jpeg", discount: 5 },
  { id: 8, name: "ع النار", subtitle: "مشويات ومأكولات", category: "مطاعم وكافيهات", image: "1795165950642-4822477111220966509168042.jpg", discount: 5 },
  { id: 9, name: "أولاد جندي", subtitle: "مطعم جندي", category: "مطاعم وكافيهات", image: "1795910868771-unnamed.jpeg", discount: null },

  // === الصفحة 1 (العمود الأيسر) ===
  { id: 10, name: "جاد", subtitle: "كشري جاد", category: "مطاعم وكافيهات", image: "logo (45).jpg", discount: 10 },
  { id: 11, name: "علي كبر", subtitle: "كبر علي", category: "مطاعم وكافيهات", image: "1795876500798-alikabarlogo.jpg", discount: null },
  { id: 12, name: "كافيلو", subtitle: "Cavello", category: "مطاعم وكافيهات", image: "logo (69).jpg", discount: 10 },
  { id: 13, name: "On Public", subtitle: "Burger Planet", category: "مطاعم وكافيهات", image: "logo (58).jpg", discount: 10 },
  { id: 14, name: "مطعم الهنا", subtitle: "مأكولات شعبية وسندوتشات سوري", category: "مطاعم وكافيهات", image: "logo (72).jpg", discount: null },
  { id: 15, name: "مطعم طعمة", subtitle: "TE3MA", category: "مطاعم وكافيهات", image: "logo (40).jpg", discount: null },
  { id: 16, name: "عمو سنجاري", subtitle: "مأكولات بحرية", category: "مطاعم وكافيهات", image: "logo (34).jpg", discount: 10 },
  { id: 17, name: "لاميرا", subtitle: "Lamera Restaurant & Lounge", category: "مطاعم وكافيهات", image: "logo (49).jpg", discount: 7 },
  { id: 18, name: "سركتش", subtitle: "SRAKTACH", category: "مطاعم وكافيهات", image: "logo (21).jpg", discount: 5 },
  { id: 19, name: "لينو كافيه", subtitle: "LENO Restaurant & Cafe", category: "مطاعم وكافيهات", image: "logo (54).jpg", discount: 10 },
  { id: 20, name: "مطعم الباشا", subtitle: "مشويات ومأكولات", category: "مطاعم وكافيهات", image: "logo (38).jpg", discount: "حتى 25%" },
  { id: 21, name: "عمو فطاطري", subtitle: "فطائر وبيتزا شرقي", category: "مطاعم وكافيهات", image: "logo (37).jpg", discount: 5 },
  { id: 22, name: "بيتزاية وكرباية", subtitle: "بيتزا وكريب", category: "مطاعم وكافيهات", image: "logo (10).jpg", discount: 5 },

  // === الصفحة 2: صيدليات الكل ===
  { id: 23, name: "صيدلية دكتور أسامة صفوت", subtitle: "صيدليات زيان سابقاً • خدمات طبية ودوائية", category: "صيدليات", image: "logo (12).jpg", discount: "حتى 10%" },
  { id: 24, name: "صيدلية العباسية", subtitle: "خدمة 24 ساعة", category: "صيدليات", image: "logo (52).jpg", discount: "حتى 10%" },
  { id: 25, name: "صيدليات الأمراء", subtitle: "El Omara Pharmacies", category: "صيدليات", image: "logo (56).jpg", discount: "حتى 20%" },
  { id: 26, name: "صيدلية د/ شريف", subtitle: "د. شريف محمد عباس", category: "صيدليات", image: "logo (67).jpg", discount: null },
  { id: 27, name: "صيدلية الجامع", subtitle: "خدمة دوائية متميزة", category: "صيدليات", image: "logo (68).jpg", discount: "حتى 10%" },
  { id: 28, name: "صيدلية د. مني", subtitle: "رعاية صحية وأدوية", category: "صيدليات", image: "logo (87).jpg", discount: "حتى 20%" },

  // === الصفحة 2: ماركت الكل ===
  { id: 29, name: "سوبر ماركت الكارما", subtitle: "لجميع السلع الغذائية", category: "سوبر ماركت وغذائيات", image: "logo (17).jpg", discount: null },
  { id: 30, name: "ميزة بلس", subtitle: "Meeza Hyper +", category: "سوبر ماركت وغذائيات", image: "logo (39).jpg", discount: 4 },
  { id: 31, name: "دكان الحي", subtitle: "أصلك ومكانك", category: "سوبر ماركت وغذائيات", image: "logo (53).jpg", discount: 2 },
  { id: 32, name: "جروب المتوكل على الله", subtitle: "منتجات غذائية", category: "سوبر ماركت وغذائيات", image: "logo (35).jpg", discount: "حتى 10%" },
  { id: 33, name: "بروتين الفخراني", subtitle: "لحوم ودواجن طازجة", category: "سوبر ماركت وغذائيات", image: "logo (18).jpg", discount: null },

  // === الصفحة 2 (باقي القائمة) ===
  { id: 34, name: "مكتبة تبارك الله", subtitle: "أدوات مكتبية ومدرسية", category: "مكتبات وخدمات", image: "logo (65).jpg", discount: "حتى 25%" },
  { id: 35, name: "Zodiac", subtitle: "ملابس وأزياء", category: "ملابس وأحذية", image: "logo (83).jpg", discount: null },
  { id: 36, name: "فروت سلاط", subtitle: "Fruit Salad", category: "عصائر وحلويات", image: "logo (44).jpg", discount: 10 },
  { id: 37, name: "بن القصري", subtitle: "Coffee & Cafe", category: "مطاعم وكافيهات", image: "logo (27).jpg", discount: "حتى 10%" },

  // === الصفحة 3 ===
  { id: 38, name: "عطارة الأندلس", subtitle: "Al-Andalus توابل وأعشاب", category: "سوبر ماركت وغذائيات", image: "logo (71).jpg", discount: "حتى 10%" },
  { id: 39, name: "ستارت", subtitle: "Start Mobile Accessories", category: "إلكترونيات وإكسسوارات", image: "logo (26).jpg", discount: "حتى 50%" },
  { id: 40, name: "العطار جروب", subtitle: "Attar Group", category: "إلكترونيات وإكسسوارات", image: "logo (23).jpg", discount: 10 },
  { id: 41, name: "CR7", subtitle: "Shoes & Sports Wear", category: "ملابس وأحذية", image: "logo (57).jpg", discount: "حتى 10%" },
  { id: 42, name: "أوركيدا للعطور", subtitle: "Orchida Perfumes", category: "عطور وتجميل", image: "logo (31).jpg", discount: "حتى 25%" },
  { id: 43, name: "مركز طيبة للنظارات", subtitle: "TIBA Optics", category: "بصريات وإكسسوارات", image: "1795720281772-6808785081307624568130209.jpg", discount: 15 },
  { id: 44, name: "لينو للسيدات", subtitle: "Leeno Women's Wear", category: "ملابس وأحذية", image: "logo (76).jpg", discount: "حتى 50%" },

  // === الصفحة 4 ===
  { id: 45, name: "وافل كراميلو", subtitle: "Waffle Caramelo", category: "عصائر وحلويات", image: "1795423555029-7337266264575839609312122.jpg", discount: null },
  { id: 46, name: "ذا لندن", subtitle: "The London", category: "ملابس وأحذية", image: "logo (16).jpg", discount: 5 },
  { id: 47, name: "سالا", subtitle: "Salla Bola & Mina", category: "عطور وتجميل", image: "logo (80).jpg", discount: "حتى 60%" },
  { id: 48, name: "الجعفري للمراتب", subtitle: "Gafary Bed Mattress", category: "أدوات منزلية ومفروشات", image: "logo (1).jpg", discount: 20 },
  { id: 49, name: "تجهيز العروسة", subtitle: "للأدوات المنزلية", category: "أدوات منزلية ومفروشات", image: "logo (78).jpg", discount: "حتى 20%" },
  { id: 50, name: "لاف سيكرت", subtitle: "LV Secret", category: "عطور وتجميل", image: "logo (84).jpg", discount: "حتى 60%" },
  { id: 51, name: "مطعم لمة", subtitle: "Lma Restaurant", category: "مطاعم وكافيهات", image: "logo (82).jpg", discount: 10 },

  // === الصفحة 5 ===
  { id: 52, name: "بيت العسل", subtitle: "عسل طبيعي ومنتجات نحل", category: "سوبر ماركت وغذائيات", image: "logo.jpg", discount: "حتى 10%" },
  { id: 53, name: "ماتشيلو", subtitle: "Macello Meat & Chicken Market", category: "سوبر ماركت وغذائيات", image: "logo (2).jpg", discount: "حتى 40%" }
];
