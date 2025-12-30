import { useState } from 'react';
import Container from '@components/common/Container';
import Button from '@components/common/Button';
import SEO from '@components/seo/SEO';
import { pageSEO } from '@components/seo/seoConfig';
import { CONTACT_INFO } from '@utils/constants';

const ContactAr = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    country: '',
    phone: '',
    productInterest: '',
    message: '',
  });

  const [status, setStatus] = useState({ type: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setStatus({ type: '', message: '' });

    try {
      const response = await fetch('https://formspree.io/f/xojqaawe', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          company: formData.company,
          country: formData.country,
          phone: formData.phone,
          productInterest: formData.productInterest,
          message: formData.message,
          _subject: `New Inquiry from ${formData.name} - ${formData.company}`,
        }),
      });

      if (response.ok) {
        setStatus({
          type: 'success',
          message: 'شكراً لاستفسارك! سنقوم بالرد عليك في غضون ٢٤ ساعة.',
        });
        setFormData({
          name: '',
          email: '',
          company: '',
          country: '',
          phone: '',
          productInterest: '',
          message: '',
        });
      } else {
        throw new Error('Submission failed');
      }
    } catch (error) {
      setStatus({
        type: 'error',
        message: 'حدث خطأ ما. يرجى المحاولة مرة أخرى أو مراسلتنا عبر البريد الإلكتروني مباشرة على ' + CONTACT_INFO.email,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div dir="rtl" className="font-arabic text-right">
      <SEO {...pageSEO.contact} title="اتصل بنا - أليكس لاند" description="تواصل معنا للحصول على معلومات عن المنتج، أو الأسعار، أو العينات، أو فرص الشراكة." />

      {/* Page Header */}
      <section className="text-white py-16" style={{ backgroundColor: '#224434' }}>
        <Container>
          <h1 className="text-4xl md:text-5xl font-display font-bold mb-4 text-white">اتصل بنا</h1>
          <p className="text-lg text-white max-w-2xl" style={{ opacity: 0.9 }}>
            تواصل معنا للحصول على معلومات عن المنتج، أو الأسعار، أو العينات، أو فرص الشراكة.
          </p>
        </Container>
      </section>

      {/* Contact Information & Quick Actions */}
      <section 
        className="py-16 relative"
        style={{
          background: '#FFFFFF',
          marginTop: '-20px',
          marginBottom: '-20px',
          paddingTop: '60px',
          paddingBottom: '60px'
        }}
      >
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Email */}
            <div className="bg-white p-6 rounded-lg shadow-md text-center">
              <div className="text-4xl mb-4">📧</div>
              <h3 className="text-lg font-display font-semibold mb-2" style={{ color: '#224434' }}>راسلنا عبر البريد</h3>
              <a
                href={`mailto:${CONTACT_INFO.email}`}
                className="hover:underline break-all block mb-4"
                style={{ color: '#D67030' }}
              >
                {CONTACT_INFO.email}
              </a>
              <div className="mt-4">
                <a href={`mailto:${CONTACT_INFO.email}`}>
                  <Button 
                    size="sm" 
                    className="w-full"
                    style={{
                      backgroundColor: '#D67030',
                      color: '#FFFFFF'
                    }}
                  >
                    إرسال بريد إلكتروني
                  </Button>
                </a>
              </div>
            </div>

            {/* Phone */}
            <div className="bg-white p-6 rounded-lg shadow-md text-center">
              <div className="text-4xl mb-4">📞</div>
              <h3 className="text-lg font-display font-semibold mb-2" style={{ color: '#224434' }}>اتصل بنا</h3>
              <div className="space-y-3 mb-4">
                <div>
                  <div className="mb-1" style={{ color: '#224434', fontSize: '0.875rem', fontWeight: '500' }}>
                    {CONTACT_INFO.phone1.name}
                  </div>
                  <a href={CONTACT_INFO.phone1.tel} className="block hover:underline mb-2 font-ltr" style={{ color: '#D67030' }}>
                    {CONTACT_INFO.phone1.display}
                  </a>
                  <a href={CONTACT_INFO.phone1.tel}>
                    <Button 
                      size="sm" 
                      className="w-full"
                      style={{
                        backgroundColor: '#D67030',
                        color: '#FFFFFF'
                      }}
                    >
                      📞 اتصال
                    </Button>
                  </a>
                </div>
                <div>
                  <div className="mb-1" style={{ color: '#224434', fontSize: '0.875rem', fontWeight: '500' }}>
                    {CONTACT_INFO.phone2.name}
                  </div>
                  <a href={CONTACT_INFO.phone2.tel} className="block hover:underline mb-2 font-ltr" style={{ color: '#D67030' }}>
                    {CONTACT_INFO.phone2.display}
                  </a>
                  <a href={CONTACT_INFO.phone2.tel}>
                    <Button 
                      size="sm" 
                      className="w-full"
                      style={{
                        backgroundColor: '#D67030',
                        color: '#FFFFFF'
                      }}
                    >
                      📞 اتصال
                    </Button>
                  </a>
                </div>
              </div>
            </div>

            {/* WhatsApp */}
            <div className="bg-white p-6 rounded-lg shadow-md text-center">
              <div className="text-4xl mb-4">💬</div>
              <h3 className="text-lg font-display font-semibold mb-2" style={{ color: '#224434' }}>واتساب</h3>
              <div className="space-y-3">
                <div>
                  <div className="mb-1" style={{ color: '#224434', fontSize: '0.875rem', fontWeight: '500' }}>
                    {CONTACT_INFO.phone1.name}
                  </div>
                  <a href={`https://wa.me/${CONTACT_INFO.phone1.tel.replace('tel:+', '')}`} target="_blank" rel="noopener noreferrer" className="block hover:underline mb-2 font-ltr" style={{ color: '#D67030' }}>
                    {CONTACT_INFO.phone1.display}
                  </a>
                  <a href={`https://wa.me/${CONTACT_INFO.phone1.tel.replace('tel:+', '')}`} target="_blank" rel="noopener noreferrer">
                    <Button size="sm" className="w-full bg-green-500 hover:bg-green-600 text-white font-bold">💬 واتساب</Button>
                  </a>
                </div>
                <div>
                  <div className="mb-1" style={{ color: '#224434', fontSize: '0.875rem', fontWeight: '500' }}>
                    {CONTACT_INFO.phone2.name}
                  </div>
                  <a href={`https://wa.me/${CONTACT_INFO.phone2.tel.replace('tel:+', '')}`} target="_blank" rel="noopener noreferrer" className="block hover:underline mb-2 font-ltr" style={{ color: '#D67030' }}>
                    {CONTACT_INFO.phone2.display}
                  </a>
                  <a href={`https://wa.me/${CONTACT_INFO.phone2.tel.replace('tel:+', '')}`} target="_blank" rel="noopener noreferrer">
                    <Button size="sm" className="w-full bg-green-500 hover:bg-green-600 text-white font-bold">💬 واتساب</Button>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Inquiry Form */}
      <section 
        className="py-16 relative"
        style={{
          background: 'rgba(59, 166, 200, 0.05)',
          marginTop: '-20px',
          marginBottom: '-20px',
          paddingTop: '60px',
          paddingBottom: '60px'
        }}
      >
        <Container>
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl font-display font-bold mb-6 text-center" style={{ color: '#224434' }}>
              أرسل لنا استفسارك
            </h2>
            <p className="text-center mb-8" style={{ color: '#224434' }}>
              املأ النموذج أدناه وسنقوم بالرد عليك في غضون ٢٤ ساعة.
            </p>

            <form onSubmit={handleSubmit} className="bg-white p-8 rounded-lg shadow-md">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium mb-2" style={{ color: '#224434' }}>
                    الاسم بالكامل *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2"
                    style={{
                      borderColor: '#224434',
                      color: '#224434'
                    }}
                    onFocus={(e) => {
                      e.target.style.borderColor = '#D67030';
                      e.target.style.boxShadow = '0 0 0 2px rgba(214, 112, 48, 0.2)';
                    }}
                    onBlur={(e) => {
                      e.target.style.borderColor = '#224434';
                      e.target.style.boxShadow = 'none';
                    }}
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium mb-2" style={{ color: '#224434' }}>
                    البريد الإلكتروني *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2"
                    style={{
                      borderColor: '#224434',
                      color: '#224434'
                    }}
                    onFocus={(e) => {
                      e.target.style.borderColor = '#D67030';
                      e.target.style.boxShadow = '0 0 0 2px rgba(214, 112, 48, 0.2)';
                    }}
                    onBlur={(e) => {
                      e.target.style.borderColor = '#224434';
                      e.target.style.boxShadow = 'none';
                    }}
                  />
                </div>

                <div>
                  <label htmlFor="company" className="block text-sm font-medium mb-2" style={{ color: '#224434' }}>
                    اسم الشركة *
                  </label>
                  <input
                    type="text"
                    id="company"
                    name="company"
                    value={formData.company}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2"
                    style={{
                      borderColor: '#224434',
                      color: '#224434'
                    }}
                    onFocus={(e) => {
                      e.target.style.borderColor = '#D67030';
                      e.target.style.boxShadow = '0 0 0 2px rgba(214, 112, 48, 0.2)';
                    }}
                    onBlur={(e) => {
                      e.target.style.borderColor = '#224434';
                      e.target.style.boxShadow = 'none';
                    }}
                  />
                </div>

                <div>
                  <label htmlFor="country" className="block text-sm font-medium mb-2" style={{ color: '#224434' }}>
                    الدولة *
                  </label>
                  <input
                    type="text"
                    id="country"
                    name="country"
                    value={formData.country}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2"
                    style={{
                      borderColor: '#224434',
                      color: '#224434'
                    }}
                    onFocus={(e) => {
                      e.target.style.borderColor = '#D67030';
                      e.target.style.boxShadow = '0 0 0 2px rgba(214, 112, 48, 0.2)';
                    }}
                    onBlur={(e) => {
                      e.target.style.borderColor = '#224434';
                      e.target.style.boxShadow = 'none';
                    }}
                  />
                </div>

                <div>
                  <label htmlFor="phone" className="block text-sm font-medium mb-2" style={{ color: '#224434' }}>
                    رقم الهاتف
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2"
                    style={{
                      borderColor: '#224434',
                      color: '#224434'
                    }}
                    onFocus={(e) => {
                      e.target.style.borderColor = '#D67030';
                      e.target.style.boxShadow = '0 0 0 2px rgba(214, 112, 48, 0.2)';
                    }}
                    onBlur={(e) => {
                      e.target.style.borderColor = '#224434';
                      e.target.style.boxShadow = 'none';
                    }}
                  />
                </div>

                <div>
                  <label htmlFor="productInterest" className="block text-sm font-medium mb-2" style={{ color: '#224434' }}>
                    المنتج الذي تهتم به
                  </label>
                  <select
                    id="productInterest"
                    name="productInterest"
                    value={formData.productInterest}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2"
                    style={{
                      borderColor: '#224434',
                      color: '#224434'
                    }}
                    onFocus={(e) => {
                      e.target.style.borderColor = '#D67030';
                      e.target.style.boxShadow = '0 0 0 2px rgba(214, 112, 48, 0.2)';
                    }}
                    onBlur={(e) => {
                      e.target.style.borderColor = '#224434';
                      e.target.style.boxShadow = 'none';
                    }}
                  >
                    <option value="">اختر فئة...</option>
                    <option value="frozen-fruits">فواكه مجمدة</option>
                    <option value="fresh-fruits">فواكه طازجة</option>
                    <option value="frozen-vegetables">خضروات مجمدة</option>
                    <option value="french-fries">بطاطس نصف مقلية</option>
                    <option value="all">جميع المنتجات</option>
                  </select>
                </div>
              </div>

              <div className="mt-6">
                <label htmlFor="message" className="block text-sm font-medium mb-2" style={{ color: '#224434' }}>
                    الرسالة *
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows="6"
                  placeholder="أخبرنا عن استفسارك، متطلبات الحد الأدنى للطلب (MOQ)، ميناء الوجهة، إلخ."
                  className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2"
                  style={{
                    borderColor: '#224434',
                    color: '#224434'
                  }}
                  onFocus={(e) => {
                    e.target.style.borderColor = '#D67030';
                    e.target.style.boxShadow = '0 0 0 2px rgba(214, 112, 48, 0.2)';
                  }}
                  onBlur={(e) => {
                    e.target.style.borderColor = '#224434';
                    e.target.style.boxShadow = 'none';
                  }}
                />
              </div>

              {status.message && (
                <div
                  className={`mt-6 p-4 rounded-lg ${
                    status.type === 'success'
                      ? 'bg-green-50 text-green-800 border border-green-200'
                      : 'bg-red-50 text-red-800 border border-red-200'
                  }`}
                >
                  {status.message}
                </div>
              )}

              <div className="mt-6 flex flex-col md:flex-row gap-4">
                <Button
                  type="submit"
                  disabled={isSubmitting}
                  size="lg"
                  className="w-full md:w-auto font-bold"
                  style={{
                    backgroundColor: '#D67030',
                    color: '#FFFFFF'
                  }}
                >
                  {isSubmitting ? 'جاري الإرسال...' : 'إرسال الاستفسار'}
                </Button>
                <a
                  href={`mailto:${CONTACT_INFO.email}?subject=${encodeURIComponent('طلب عرض سعر - منتجات أليكس لاند')}&body=${encodeURIComponent('فريق أليكس لاند الموقر،\n\nأود طلب عرض سعر لما يلي:\n\nالمنتج (المنتجات):\nالكمية:\nميناء الوجهة:\nشرط الإنكوتيرمز المفضل (FOB/CIF/CFR):\nمتطلبات إضافية:\n\nمع الشكر والتقدير،\n')}`}
                  className="inline-block"
                >
                  <Button
                    type="button"
                    size="lg"
                    className="w-full md:w-auto font-bold"
                    style={{
                      backgroundColor: '#D67030',
                      color: '#FFFFFF'
                    }}
                  >
                    طلب عرض سعر عبر البريد
                  </Button>
                </a>
              </div>
            </form>
          </div>
        </Container>
      </section>

      {/* Location Info */}
      <section 
        className="py-16 relative text-white"
        style={{
          backgroundColor: '#224434',
          marginTop: '-20px',
          paddingTop: '60px',
          paddingBottom: '60px'
        }}
      >
        <Container>
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl font-display font-bold mb-6 text-white">موقعنا</h2>
            <div className="bg-white p-8 rounded-lg shadow-md">
              <div className="text-4xl mb-4">📍</div>
              <h3 className="text-xl font-display font-semibold mb-2" style={{ color: '#224434' }}>
                الإسكندرية، مصر
              </h3>
              <p className="mb-4" style={{ color: '#224434' }}>
                تقع الشركة في موقع استراتيجي في الميناء الرئيسي لمصر على البحر المتوسط، مما يسهل الوصول إلى المناطق الزراعية المتميزة والبنية التحتية الحديثة للتصدير.
              </p>
              <p className="text-sm" style={{ color: '#224434' }}>
                نحن نخدم العملاء في جميع أنحاء العالم من خلال شحن موثوق إلى أوروبا والشرق الأوسط وأفريقيا وآسيا وما وراء ذلك.
              </p>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
};

export default ContactAr;

