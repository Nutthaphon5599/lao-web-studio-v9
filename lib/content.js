export const projects = [
  {
    slug: 'tum-pa-guay-restaurant',
    title: { lo: 'ຮ້ານຕຳຕູບປ່າກ້ວຍ', th: 'ร้านตำตูบป่าก้วย', en: 'Tum Pa Guay Restaurant' },
    category: { lo: 'ເວັບຮ້ານອາຫານ', th: 'เว็บไซต์ร้านอาหาร', en: 'Restaurant Website' },
    description: {
      lo: 'ເວັບຮ້ານອາຫານ 3 ພາສາ ພ້ອມເມນູ, Google Maps, ປຸ່ມຕິດຕໍ່ ແລະ SEO.',
      th: 'เว็บไซต์ร้านอาหาร 3 ภาษา พร้อมเมนู Google Maps ปุ่มติดต่อ และ SEO',
      en: 'A multilingual restaurant website with menu discovery, Google Maps, contact actions and SEO.'
    },
    image: '/tum-pa-guay.jpg',
    gallery: ['/tum-pa-guay.jpg', '/logo.png', '/tum-pa-guay.jpg'],
    technologies: ['Next.js', 'Responsive UI', 'SEO', 'Google Maps', '3 Languages'],
    url: 'https://nutthaphon5599.github.io/tum-pa-guay-restaurant-6.2/'
  },
  {
    slug: 'lao-web-studio',
    title: { lo: 'Lao Web Studio', th: 'Lao Web Studio', en: 'Lao Web Studio' },
    category: { lo: 'ເວັບບໍລິສັດ', th: 'เว็บไซต์บริษัท', en: 'Business Website' },
    description: {
      lo: 'ເວັບບໍລິສັດສຳລັບສະແດງບໍລິການ, ຜົນງານ, ລາຄາ ແລະ ຮັບລູກຄ້າໃໝ່.',
      th: 'เว็บไซต์บริษัทสำหรับแสดงบริการ ผลงาน ราคา และรับลูกค้าใหม่',
      en: 'A business website designed to present services, case studies, pricing and generate leads.'
    },
    image: '/logo.png',
    gallery: ['/logo.png', '/tum-pa-guay.jpg', '/logo.png'],
    technologies: ['Next.js', 'Netlify', 'SEO', 'App Router', '3 Languages'],
    url: 'https://soft-medovik-2191fa.netlify.app'
  },
  {
    slug: 'future-project',
    title: { lo: 'ໂຄງການຕໍ່ໄປ', th: 'โครงการถัดไป', en: 'Next Project' },
    category: { lo: 'ກຳລັງຮັບງານ', th: 'กำลังรับงาน', en: 'Now Booking' },
    description: {
      lo: 'ພື້ນທີ່ສຳລັບຜົນງານລູກຄ້າລາຍຕໍ່ໄປ.',
      th: 'พื้นที่สำหรับผลงานลูกค้ารายถัดไป',
      en: 'Reserved for the next client success story.'
    },
    image: '/logo.png',
    gallery: ['/logo.png'],
    technologies: ['Custom Design', 'Responsive', 'SEO Ready'],
    url: '#contact'
  }
];

export const pricingPlans = [
  { key:'landing', name:{lo:'Landing Page',th:'Landing Page',en:'Landing Page'}, price:'1,499,000 ₭', features:['1 focused page','Responsive design','Contact CTA','Basic SEO','Netlify deployment'] },
  { key:'business', name:{lo:'Business Website',th:'Business Website',en:'Business Website'}, price:'2,999,000 ₭', features:['Up to 8 pages','Portfolio section','Google Maps','3 languages','Business SEO'] },
  { key:'restaurant', name:{lo:'Restaurant Website',th:'Restaurant Website',en:'Restaurant Website'}, price:'3,499,000 ₭', features:['Menu categories','Gallery','Google Maps','WhatsApp actions','Reservation-ready'] },
  { key:'ecommerce', name:{lo:'E-commerce',th:'E-commerce',en:'E-commerce'}, price:'5,999,000 ₭', features:['Product catalog','Cart workflow','Customer contact','Admin-ready','Custom integrations'] },
  { key:'custom', name:{lo:'Custom System',th:'Custom System',en:'Custom System'}, price:'Contact us', features:['Custom requirements','Database planning','Dashboard','Authentication','Technical support'] }
];
