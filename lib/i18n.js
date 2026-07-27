export const locales = ['lo', 'th', 'en'];

export const dictionaries = {
  lo: {
    nav: ['ບໍລິການ', 'ຜົນງານ', 'ແພັກເກດ', 'ບົດຄວາມ', 'ຕິດຕໍ່'],
    hero: 'ສ້າງເວັບໄຊທ໌ລະດັບມືອາຊີບ ສຳລັບທຸລະກິດລາວ',
    sub: 'ອອກແບບສວຍງາມ, ໄວ, ຮອງຮັບມືຖື, SEO, Google Maps ແລະ ລະບົບຫຼັງບ້ານ.',
    quote: 'ຂໍໃບສະເໜີລາຄາ', work: 'ເບິ່ງຜົນງານ', services: 'ບໍລິການສຳລັບການເຕີບໂຕອອນລາຍ',
    portfolio: 'ຜົນງານຂອງພວກເຮົາ', pricing: 'ແພັກເກດລາຄາ', blog: 'ບົດຄວາມ ແລະ SEO', contact: 'ຕິດຕໍ່ Lao Web Studio'
  },
  th: {
    nav: ['บริการ', 'ผลงาน', 'แพ็กเกจ', 'บทความ', 'ติดต่อ'],
    hero: 'เว็บไซต์ระดับมืออาชีพ สำหรับธุรกิจในลาว',
    sub: 'ออกแบบสวย โหลดเร็ว รองรับมือถือ SEO, Google Maps และระบบหลังบ้านที่ใช้งานง่าย',
    quote: 'ขอใบเสนอราคา', work: 'ดูผลงาน', services: 'บริการเพื่อการเติบโตออนไลน์',
    portfolio: 'ผลงานของเรา', pricing: 'แพ็กเกจราคา', blog: 'บทความและ SEO', contact: 'ติดต่อ Lao Web Studio'
  },
  en: {
    nav: ['Services', 'Portfolio', 'Pricing', 'Blog', 'Contact'],
    hero: 'Professional websites for businesses in Laos',
    sub: 'Elegant, fast, mobile-friendly websites with SEO, Google Maps, and a practical admin system.',
    quote: 'Request a quote', work: 'View portfolio', services: 'Digital services built for growth',
    portfolio: 'Selected work', pricing: 'Pricing packages', blog: 'Blog and SEO', contact: 'Contact Lao Web Studio'
  }
};

export function isLocale(value) { return locales.includes(value); }
export function getDictionary(locale) { return dictionaries[locale] ?? dictionaries.lo; }
