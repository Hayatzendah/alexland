import Container from '@components/common/Container';
import SEO from '@components/seo/SEO';
import { pageSEO } from '@components/seo/seoConfig';

const QualityAr = () => {
  return (
    <div dir="rtl" className="font-arabic">
      <SEO {...pageSEO.quality} title="الجودة والامتثال - أليكس لاند" description="التزامنا بسلامة الغذاء وضمان الجودة ومعايير الامتثال الدولية." />

      {/* Page Header */}
      <section className="text-white py-16" style={{ backgroundColor: '#224434' }}>
        <Container>
          <h1 className="text-4xl md:text-5xl font-display font-bold mb-4 text-white">الجودة والامتثال</h1>
          <p className="text-lg text-white max-w-2xl" style={{ opacity: 0.9 }}>
            التزامنا بسلامة الغذاء، وضمان الجودة، ومعايير الامتثال الدولية.
          </p>
        </Container>
      </section>

      {/* HACCP Section */}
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
          <div className="max-w-5xl mx-auto">
            <h2 className="text-3xl font-display font-bold mb-6" style={{ color: '#224434' }}>منهج قائم على الهاسب (HACCP)</h2>
            <p className="leading-relaxed mb-6" style={{ color: '#224434' }}>
              يتم تجهيز جميع منتجاتنا في منشآت معتمدة من الهاسب (HACCP) تتبع مبادئ سلامة الأغذية المعترف بها دولياً. يضمن نظام تحليل المخاطر ونقاط التحكم الحرجة (HACCP) الخاص بنا تحديد المخاطر المحتملة لسلامة الأغذية والسيطرة عليها بشكل منهجي طوال عملية الإنتاج.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
              <div className="bg-neutral-sand p-6 rounded-lg">
                <h3 className="text-xl font-display font-semibold mb-4" style={{ color: '#224434' }}>عملية الهاسب الخاصة بنا</h3>
                <ul className="space-y-3" style={{ color: '#224434' }}>
                  <li className="flex items-start">
                    <span className="font-bold ml-2" style={{ color: '#D67030' }}>١.</span>
                    <span><strong>تحليل المخاطر:</strong> تحديد المخاطر البيولوجية والكيميائية والفيزيائية</span>
                  </li>
                  <li className="flex items-start">
                    <span className="font-bold ml-2" style={{ color: '#D67030' }}>٢.</span>
                    <span><strong>نقاط التحكم الحرجة:</strong> تحديد المراحل الحرجة التي تتطلب الرقابة</span>
                  </li>
                  <li className="flex items-start">
                    <span className="font-bold ml-2" style={{ color: '#D67030' }}>٣.</span>
                    <span><strong>الحدود والمراقبة:</strong> وضع ومراقبة الحدود الحرجة</span>
                  </li>
                  <li className="flex items-start">
                    <span className="font-bold ml-2" style={{ color: '#D67030' }}>٤.</span>
                    <span><strong>الإجراءات التصحيحية:</strong> تحديد الإجراءات عند حدوث انحرافات</span>
                  </li>
                  <li className="flex items-start">
                    <span className="font-bold ml-2" style={{ color: '#D67030' }}>٥.</span>
                    <span><strong>التحقق:</strong> التحقق المنتظم ومراجعة النظام</span>
                  </li>
                  <li className="flex items-start">
                    <span className="font-bold ml-2" style={{ color: '#D67030' }}>٦.</span>
                    <span><strong>التوثيق:</strong> الاحتفاظ بسجلات ووثائق كاملة</span>
                  </li>
                </ul>
              </div>
              <div>
                <img
                  src="/images/Untitled design (3).jpg"
                  alt="ضمان جودة الهاسب"
                  className="w-full rounded-lg shadow-md object-cover"
                  style={{ maxHeight: '400px', objectFit: 'cover' }}
                />
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Traceability */}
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
            <h2 className="text-3xl font-display font-bold mb-6" style={{ color: '#224434' }}>تتبع كامل للمنتجات</h2>
            <p className="leading-relaxed mb-6" style={{ color: '#224434' }}>
              نحن نحافظ على أنظمة تتبع شاملة تتبع المنتجات من مصدر المزرعة وحتى التجهيز والتخزين والتصدير. يتم توثيق كل تشغيلة بالكامل، مما يسمح بالتعرف السريع على مزارع المصدر وتواريخ التجهيز وتاريخ المناولة.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white p-6 rounded-lg shadow-md text-right">
                <h4 className="text-lg font-semibold mb-3" style={{ color: '#224434' }}>من المزرعة إلى التجهيز</h4>
                <ul className="space-y-2 text-sm" style={{ color: '#224434' }}>
                  <li>• تحديد هوية المزارع وسجلات المزرعة</li>
                  <li>• تاريخ الحصاد وموقع الحقل</li>
                  <li>• وثائق النقل</li>
                  <li>• سجلات فحص الاستلام</li>
                </ul>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-md text-right">
                <h4 className="text-lg font-semibold mb-3" style={{ color: '#224434' }}>من التجهيز إلى الميناء</h4>
                <ul className="space-y-2 text-sm" style={{ color: '#224434' }}>
                  <li>• أرقام تشغيلات الإنتاج</li>
                  <li>• نتائج اختبارات مراقبة الجودة</li>
                  <li>• سجلات التخزين والمناولة</li>
                  <li>• وثائق الشحن والتصدير</li>
                </ul>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Quality Checks */}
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
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl font-display font-bold mb-6" style={{ color: '#224434' }}>فحوصات الجودة</h2>
            <p className="leading-relaxed mb-6" style={{ color: '#224434' }}>
              تضمن عملية مراقبة الجودة متعددة المراحل وصول المنتجات ذات الدرجة التصديرية فقط إلى عملائنا:
            </p>
            <div className="space-y-4">
              <div className="pr-4" style={{ borderRight: '4px solid #D67030' }}>
                <h4 className="font-semibold mb-2" style={{ color: '#224434' }}>فحص المواد الخام</h4>
                <p className="text-sm" style={{ color: '#224434' }}>
                  الفحص البصري، فرز الأحجام، إزالة العيوب، وتصنيف الجودة عند الاستلام من المزارع.
                </p>
              </div>
              <div className="pr-4" style={{ borderRight: '4px solid #D67030' }}>
                <h4 className="font-semibold mb-2" style={{ color: '#224434' }}>ضوابط التجهيز</h4>
                <p className="text-sm" style={{ color: '#224434' }}>
                  مراقبة درجة الحرارة، معايير النظافة، معايرة المعدات، وفحوصات الجودة أثناء العملية.
                </p>
              </div>
              <div className="pr-4" style={{ borderRight: '4px solid #D67030' }}>
                <h4 className="font-semibold mb-2" style={{ color: '#224434' }}>اختبار المنتج النهائي</h4>
                <p className="text-sm" style={{ color: '#224434' }}>
                  المظهر، تناسق الحجم، دقة الوزن، الفحص الميكروبيولوجي، وسلامة التعبئة والتغليف.
                </p>
              </div>
              <div className="pr-4" style={{ borderRight: '4px solid #D67030' }}>
                <h4 className="font-semibold mb-2" style={{ color: '#224434' }}>التحقق قبل الشحن</h4>
                <p className="text-sm" style={{ color: '#224434' }}>
                  الفحص النهائي قبل تحميل الحاوية، وفحوصات درجة الحرارة، ومراجعة الوثائق.
                </p>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Certifications & Documentation */}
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
            <h2 className="text-3xl font-display font-bold mb-6" style={{ color: '#224434' }}>الشهادات والوثائق</h2>
            <p className="leading-relaxed mb-6" style={{ color: '#224434' }}>
              نحن نعمل مع أنظمة إدارة سلامة الأغذية ISO 22000 وموردي GlobalG.A.P. المعتمدين حيثما ينطبق ذلك. يتم إعداد جميع وثائق التصدير اللازمة باحترافية وتوفيرها مع كل شحنة.
            </p>
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h4 className="text-lg font-semibold mb-4" style={{ color: '#224434' }}>الوثائق المتاحة</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm" style={{ color: '#224434' }}>
                <div>
                  <p className="font-medium mb-2" style={{ color: '#224434' }}>الوثائق القياسية:</p>
                  <ul className="space-y-1">
                    <li>• شهادة التحليل</li>
                    <li>• شهادة الصحة النباتية</li>
                    <li>• الشهادة الصحية</li>
                    <li>• شهادة المنشأ</li>
                  </ul>
                </div>
                <div>
                  <p className="font-medium mb-2" style={{ color: '#224434' }}>عند الطلب:</p>
                  <ul className="space-y-1">
                    <li>• شهادات الهاسب (HACCP)</li>
                    <li>• وثائق ISO 22000</li>
                    <li>• تقارير التدقيق من طرف ثالث</li>
                    <li>• شهادات إضافية</li>
                  </ul>
                </div>
              </div>
              <p className="text-xs mt-4 italic" style={{ color: '#224434' }}>
                * تختلف الشهادات والوثائق المحددة حسب المنتج والوجهة. اتصل بنا لمعرفة المتطلبات التفصيلية.
              </p>
            </div>
          </div>
        </Container>
      </section>

      {/* Continuous Improvement */}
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
            <h2 className="text-3xl font-display font-bold mb-6 text-white">التحسين المستمر</h2>
            <p className="leading-relaxed mb-6 text-white" style={{ opacity: 0.9 }}>
              نحن نؤمن بأن الجودة ليست وجهة بل رحلة مستمرة. يقوم فريقنا بانتظام بمراجعة العمليات، وتطبيق أفضل الممارسات، والبقاء على اطلاع دائم بمعايير سلامة الأغذية الدولية المتطورة.
            </p>
            <div className="p-8 rounded-lg" style={{ backgroundColor: '#D67030' }}>
              <p className="text-lg font-medium mb-4 text-white">
                الجودة هي أولويتنا، والشفافية هي التزامنا.
              </p>
              <p className="text-white" style={{ opacity: 0.9 }}>
                اتصل بنا لمعرفة المزيد عن عمليات ضمان الجودة والشهادات الخاصة بنا، أو لطلب وثائق محددة لسوقك.
              </p>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
};

export default QualityAr;

