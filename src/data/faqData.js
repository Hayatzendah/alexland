export const faqData = [
  {
    id: 1,
    question: 'What is your minimum order quantity (MOQ)?',
    answer: 'Our MOQ varies by product and destination. Typically, we require a minimum of one 20ft container for frozen products and one 40ft container for fresh produce. For new partnerships and sample orders, we offer flexible options to help you evaluate our products before committing to larger volumes. Contact us to discuss your specific requirements and we can work together to find a suitable solution.',
    category: 'orders',
  },
  {
    id: 2,
    question: 'Which Incoterms do you support?',
    answer: 'We work with all major Incoterms including FOB (Free On Board), CIF (Cost, Insurance, and Freight), CFR (Cost and Freight), and EXW (Ex Works). Our experienced logistics team can guide you in selecting the most cost-effective and suitable Incoterm for your destination port and specific requirements. We provide full documentation and support throughout the export process.',
    category: 'logistics',
  },
  {
    id: 3,
    question: 'What quality certifications do you hold?',
    answer: 'All our products are processed in HACCP-certified facilities following international food safety standards. We also maintain ISO 22000 food safety management systems and GlobalG.A.P. certification for select products. Full documentation including certificates of analysis, phytosanitary certificates, health certificates, and other required export documentation is provided with each shipment. Additional certifications and third-party audits are available upon request.',
    category: 'quality',
  },
  {
    id: 4,
    question: 'How do you ensure product quality during shipping?',
    answer: 'We use temperature-controlled reefer containers maintained at -18°C for frozen products and 0-6°C for fresh produce, depending on product requirements. Our cold chain management includes real-time temperature monitoring systems, partnership with certified logistics providers, and comprehensive quality checks before loading. Each shipment includes detailed temperature records and quality certificates to ensure products arrive in optimal condition. Our team coordinates closely with shipping lines to minimize transit time and maintain product integrity.',
    category: 'logistics',
  },
  {
    id: 5,
    question: 'What are your payment terms?',
    answer: 'We accept various payment methods to accommodate different buyer preferences and partnership stages. Common options include Letter of Credit (LC), Telegraphic Transfer (T/T), and Cash Against Documents (CAD). For new customers, we typically work with LC at sight or T/T with deposit arrangements. Payment terms become more flexible as we build long-term partnerships based on order volume and payment history. We can discuss specific payment terms that work for both parties during quotation.',
    category: 'orders',
  },
  {
    id: 6,
    question: 'Can you provide samples before bulk orders?',
    answer: 'Yes, we offer product samples for quality evaluation before you commit to bulk orders. Sample costs and international shipping fees are typically borne by the buyer, but we can credit sample costs against your first commercial order. Samples allow you to assess our product quality, packaging, and suitability for your market. Contact us with your specific sample requirements including products of interest, quantities needed, and shipping destination.',
    category: 'orders',
  },
  {
    id: 7,
    question: 'How long is the typical lead time from order to delivery?',
    answer: 'Lead times vary depending on product type, order size, and destination. For frozen products, typical lead time is 2-3 weeks from order confirmation to shipment, plus transit time (10-30 days depending on destination). Fresh produce requires faster turnaround, typically 7-10 days from harvest to shipment. We recommend advance planning especially during peak seasons. Once we receive your specifications and confirm availability, we provide precise timelines including production, documentation, and estimated arrival dates.',
    category: 'logistics',
  },
  {
    id: 8,
    question: 'Do you offer private label and custom packaging?',
    answer: 'Yes, we offer private label packaging services for customers looking to market products under their own brand. This includes custom carton printing, retail pouch design, label application, and barcode integration. Minimum order quantities apply for custom packaging to ensure cost-effectiveness. Our team works with you to develop packaging that meets your market requirements, regulatory compliance, and brand identity. We can also provide packaging samples and mockups for approval before production.',
    category: 'orders',
  },
  {
    id: 9,
    question: 'What documentation do you provide with shipments?',
    answer: 'We provide comprehensive export documentation including Commercial Invoice, Packing List, Bill of Lading, Certificate of Origin, Phytosanitary Certificate, Health Certificate, Certificate of Analysis, and any other documents required by your destination country. All documentation is prepared accurately and submitted promptly to facilitate smooth customs clearance. Our team stays current with changing import regulations and can advise on specific documentary requirements for your market.',
    category: 'quality',
  },
  {
    id: 10,
    question: 'Are your products available year-round?',
    answer: 'Frozen products including frozen fruits, frozen vegetables, and french fries are available year-round thanks to our controlled storage facilities and production planning. Fresh produce availability follows seasonal patterns, with some products like oranges, strawberries, and pomegranates having specific harvest windows. We work closely with our buyers to plan supply throughout the year, offering seasonal calendars and advance booking opportunities to ensure supply continuity. Contact us for specific product availability schedules.',
    category: 'orders',
  },
];

export const getFaqByCategory = (category) => {
  if (category === 'all' || !category) return faqData;
  return faqData.filter(faq => faq.category === category);
};

export const faqCategories = [
  { id: 'all', name: 'All Questions' },
  { id: 'orders', name: 'Orders & Pricing' },
  { id: 'quality', name: 'Quality & Certifications' },
  { id: 'logistics', name: 'Shipping & Logistics' },
];
