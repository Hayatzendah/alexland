// Contact Information
export const CONTACT_INFO = {
  email: 'info@alexlandexpo.com',
  phone1: {
    display: '01221197992',
    tel: 'tel:+201221197992',
    international: '+20-122-119-7992',
    name: 'Mr/ Mohmed atiba'
  },
  phone2: {
    display: '01142011055',
    tel: 'tel:+201142011055',
    international: '+20-114-201-1055',
    name: 'engineer / ahmed arafa'
  },
  whatsapp: {
    number: '201221197992',
    baseUrl: 'https://wa.me/201221197992',
    getUrl: (message = 'Hi, I would like to inquire about your products.') => {
      return `https://wa.me/201221197992?text=${encodeURIComponent(message)}`;
    },
    getProductUrl: (productName) => {
      return `https://wa.me/201221197992?text=${encodeURIComponent(
        `Hi, I'm interested in learning more about ${productName}. Could you provide more details?`
      )}`;
    }
  },
  location: {
    city: 'Alexandria',
    country: 'Egypt',
    region: 'Egyptian Agricultural Hub'
  },
  social: {
    facebook: 'https://www.facebook.com/share/1BtD9t1UKK/?mibextid=wwXIfr',
    instagram: 'https://www.instagram.com/alexlandexpo?igsh=aDBidzY4MHFpYTl0&utm_source=qr',
    linkedin: 'https://www.linkedin.com/in/ahmed-arafa-8873853a1/'
  }
};

// Brand Colors
export const COLORS = {
  primary: '#224434',
  primaryDark: '#11221A',
  accent: '#D67030',
  accentDeep: '#BA5A28',
  ivory: '#FEFDFC',
  sand: '#F3ECDC',
  sage: '#5E7267',
  border: '#CBD2CE',
};

// Company Information
export const COMPANY_INFO = {
  name: 'ALEX LAND',
  tagline: 'From Egyptian Farms to Global Markets.',
  shortBio: 'ALEX LAND is an Egyptian exporter specializing in fresh and frozen fruits and vegetables. We focus on export-grade sorting, packing, and cold-chain handling to help importers and distributors receive consistent quality and reliable shipments.',
  mission: 'Deliver consistent quality produce with transparent sourcing and reliable logistics.',
  vision: 'Become a trusted long-term supplier for importers and distributors worldwide.',
  values: ['Quality', 'Transparency', 'On-time Shipping', 'Food Safety']
};

// Site Configuration
export const SITE_CONFIG = {
  url: 'https://alexlandexpo.com',
  title: 'ALEX LAND - Premium Agricultural Exports from Egypt',
  description: 'Leading Egyptian exporter of premium frozen fruits, fresh produce, and frozen vegetables. HACCP certified, international quality standards, reliable logistics.'
};
