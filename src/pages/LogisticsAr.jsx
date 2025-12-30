import Container from '@components/common/Container';
import SEO from '@components/seo/SEO';
import { pageSEO } from '@components/seo/seoConfig';

const LogisticsAr = () => {
  const incotermsAr = [
    {
      term: 'FOB (Free On Board)',
      description: 'يقوم البائع بتسليم البضائع على متن السفينة. يتحمل المشتري جميع التكاليف والمخاطر من تلك النقطة فصاعداً.',
      bestFor: 'المشترين الذين لديهم ترتيبات شحن قائمة',
    },
    {
      term: 'CIF (Cost, Insurance, Freight)',
      description: 'يدفع البائع التكاليف والتأمين والشحن إلى ميناء الوجهة. تنتقل المخاطر عندما تكون البضائع على متن السفينة.',
      bestFor: 'المشترين الذين يفضلون ترتيبات شحن شاملة',
    },
    {
      term: 'CFR (Cost and Freight)',
      description: 'يدفع البائع التكاليف والشحن إلى الوجهة. يقوم المشتري بترتيب التأمين ويتحمل المخاطر بعد التحميل.',
      bestFor: 'المشترين الذين يديرون تأمينهم الخاص',
    },
    {
      term: 'EXW (Ex Works)',
      description: 'يستلم المشتري البضائع من مقر البائع ويتولى جميع عمليات الشحن والتكاليف والمخاطر.',
      bestFor: 'المشترين الذين لديهم تحكم كامل في الشحن',
    },
  ];

  const workflowStepsAr = [
    { step: 1, title: 'الاستفسار والمواصفات', description: 'اتصل بنا بمتطلبات المنتج والكميات والوجهة المطلوبة' },
    { step: 2, title: 'عرض السعر', description: 'استلم عرض سعر مفصل يتضمن مواصفات المنتج والأسعار وخيارات الإنكوتيرمز' },
    { step: 3, title: 'تأكيد الطلب', description: 'الاتفاق على الشروط وتأكيد الطلب وترتيب طريقة الدفع' },
    { step: 4, title: 'الإنتاج ومراقبة الجودة', description: 'يتم تجهيز المنتجات واختبارها وإعدادها وفقاً للمواصفات المطلوبة' },
    { step: 5, title: 'إعداد الوثائق', description: 'يتم إعداد جميع وثائق التصدير اللازمة والتحقق منها بدقة' },
    { step: 6, title: 'تحميل الحاوية والشحن', description: 'تحميل المنتجات في حاويات يتم التحكم في درجة حرارتها وشحنها للوجهة' },
    { step: 7, title: 'التسليم والدعم', description: 'تتبع الشحنة واستلام جميع الوثائق اللازمة للتخليص الجمركي' },
  ];

  return (
    <div dir="rtl" className="font-arabic text-right">
      <SEO {...pageSEO.logistics} title="اللوجستيات التصديرية - أليكس لاند" description="شحن موثوق، شروط إنكوتيرمز مرنة، ودعم تصديري شامل من الإسكندرية إلى وجهتك." />

      {/* Page Header */}
      <section className="text-white py-16" style={{ backgroundColor: '#224434' }}>
        <Container>
          <h1 className="text-4xl md:text-5xl font-display font-bold mb-4 text-white">اللوجستيات التصديرية</h1>
          <p className="text-lg text-white max-w-2xl" style={{ opacity: 0.9 }}>
            شحن موثوق، شروط إنكوتيرمز مرنة، ودعم تصديري شامل من الإسكندرية إلى وجهتكم العالمية.
          </p>
        </Container>
      </section>

      {/* Shipping Methods */}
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
        <Container className="relative z-10">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl font-display font-bold mb-6" style={{ color: '#224434' }}>طرق الشحن</h2>
            <div className="space-y-6">
              {/* Reefer Containers */}
              <div className="bg-neutral-sand p-6 rounded-lg">
                <h3 className="text-xl font-display font-semibold mb-3" style={{ color: '#224434' }}>
                  🚢 الشحن بالحاويات المبردة (الطريقة الأساسية)
                </h3>
                <p className="mb-4" style={{ color: '#224434' }}>
                  الحاويات المبردة التي يتم التحكم في درجة حرارتها هي طريقة الشحن الأساسية لدينا للمنتجات المجمدة والمنتجات الطازجة التي تتطلب إدارة سلسلة التبريد.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="font-semibold mb-2" style={{ color: '#224434' }}>المنتجات المجمدة:</p>
                    <ul className="space-y-1" style={{ color: '#224434' }}>
                      <li>• الحفاظ عليها عند -١٨ درجة مئوية أو أقل</li>
                      <li>• حاويات مبردة ٢٠ قدم أو ٤٠ قدم</li>
                      <li>• مراقبة مستمرة لدرجة الحرارة</li>
                      <li>• مثالية للشحن لمسافات طويلة</li>
                    </ul>
                  </div>
                  <div>
                    <p className="font-semibold mb-2" style={{ color: '#224434' }}>المنتجات الطازجة:</p>
                    <ul className="space-y-1" style={{ color: '#224434' }}>
                      <li>• ضبط درجة الحرارة حسب المنتج (٠-٦ درجات مئوية)</li>
                      <li>• التحكم في الرطوبة والتهوية</li>
                      <li>• حاويات ٤٠ قدم مرتفعة (High Cube) نموذجية</li>
                      <li>• يفضل جداول الشحن السريع</li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Air Cargo */}
              <div className="bg-white border-2 border-neutral-border p-6 rounded-lg">
                <h3 className="text-xl font-display font-semibold mb-3" style={{ color: '#224434' }}>
                  ✈️ الشحن الجوي (متاح عند الطلب)
                </h3>
                <p className="mb-3" style={{ color: '#224434' }}>
                  للشحنات العاجلة، أو المنتجات الطازجة الممتازة، أو الكميات الصغيرة، تتوفر خيارات الشحن الجوي من مطار القاهرة الدولي.
                </p>
                <p className="text-sm italic" style={{ color: '#224434' }}>
                  * تعتمد أسعار الشحن الجوي وتوافره على المسار والموسم ونوع المنتج. اتصل بنا لمتطلبات محددة.
                </p>
              </div>

              {/* Land Transportation */}
              <div className="bg-white border-2 border-neutral-border p-6 rounded-lg">
                <h3 className="text-xl font-display font-semibold mb-3" style={{ color: '#224434' }}>
                  🚛 النقل البري (الشحن عبر الحدود)
                </h3>
                <p className="mb-4" style={{ color: '#224434' }}>
                  للوجهات الإقليمية والدول المجاورة، نقدم خدمات نقل بري موثوقة باستخدام شاحنات مبردة ومركبات يتم التحكم في درجة حرارتها.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="font-semibold mb-2" style={{ color: '#224434' }}>المزايا:</p>
                    <ul className="space-y-1" style={{ color: '#224434' }}>
                      <li>• فعالية التكلفة للشحن الإقليمي</li>
                      <li>• أوقات عبور أسرع للوجهات القريبة</li>
                      <li>• تسليم مباشر إلى الوجهة</li>
                      <li>• جدولة مرنة</li>
                    </ul>
                  </div>
                  <div>
                    <p className="font-semibold mb-2" style={{ color: '#224434' }}>مناسب لـ:</p>
                    <ul className="space-y-1" style={{ color: '#224434' }}>
                      <li>• الدول والمناطق المجاورة</li>
                      <li>• المنتجات الطازجة ذات العمر الافتراضي القصير</li>
                      <li>• الكميات المتوسطة إلى الكبيرة</li>
                      <li>• المنتجات التي تتطلب تحكماً في درجة الحرارة</li>
                    </ul>
                  </div>
                </div>
                <p className="text-sm italic mt-4" style={{ color: '#224434' }}>
                  * تعتمد مسارات النقل البري وأسعارها على الوجهة ونوع المنتج والكمية. اتصل بنا لمعرفة توافر المسارات وعروض الأسعار.
                </p>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Incoterms */}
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
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-display font-bold mb-6" style={{ color: '#224434' }}>فهم شروط التجارة الدولية (Incoterms)</h2>
            <p className="mb-8" style={{ color: '#224434' }}>
              تحدد شروط الإنكوتيرمز المسؤوليات بين المشتري والبائع فيما يتعلق بتكاليف الشحن والمخاطر واللوجستيات. نحن ندعم جميع شروط الإنكوتيرمز الرئيسية ويمكننا مساعدتك في اختيار الخيار الأفضل لاحتياجاتك.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {incotermsAr.map((item, index) => (
                <div key={index} className="bg-white p-6 rounded-lg shadow-md">
                  <h3 className="text-lg font-display font-semibold mb-2" style={{ color: '#224434' }}>{item.term}</h3>
                  <p className="text-sm mb-3" style={{ color: '#224434' }}>{item.description}</p>
                  <p className="text-xs font-medium" style={{ color: '#D67030' }}>
                    <strong>الأفضل لـ:</strong> {item.bestFor}
                  </p>
                </div>
              ))}
            </div>
            <div className="mt-6 p-4 rounded-lg text-center" style={{ backgroundColor: '#D67030' }}>
              <p className="text-sm text-white font-bold">
                تحتاج مساعدة في الاختيار؟ يمكن لفريق اللوجستيات لدينا التوصية بشرط الإنكوتيرمز الأكثر فعالية من حيث التكلفة لوجهتك وحجم طلبك.
              </p>
            </div>
          </div>
        </Container>
      </section>

      {/* Export Workflow */}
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
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-display font-bold text-center mb-12" style={{ color: '#224434' }}>
              عملية التصدير: من الاستفسار إلى التسليم
            </h2>
            <div className="space-y-6">
              {workflowStepsAr.map((item) => (
                <div key={item.step} className="flex gap-6 items-start">
                  <div className="flex-shrink-0 w-12 h-12 text-white rounded-full flex items-center justify-center font-bold text-lg" style={{ backgroundColor: '#D67030' }}>
                    {item.step}
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-display font-semibold mb-2" style={{ color: '#224434' }}>{item.title}</h3>
                    <p style={{ color: '#224434' }}>{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* Packaging & Container Loading */}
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
            <h2 className="text-3xl font-display font-bold mb-6" style={{ color: '#224434' }}>التعبئة والتغليف وتحميل الحاويات</h2>
            <p className="mb-6" style={{ color: '#224434' }}>
              التعبئة والتغليف المناسبة والتحميل الدقيق للحاويات أمران ضروريان لسلامة المنتج أثناء الشحن الدولي.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white p-6 rounded-lg shadow-md text-right">
                <h4 className="text-lg font-semibold mb-3" style={{ color: '#224434' }}>معايير التعبئة والتغليف</h4>
                <ul className="space-y-2 text-sm" style={{ color: '#224434' }}>
                  <li>• كراتين ومواد ذات جودة تصديرية</li>
                  <li>• تحميل على طبليات (Pallets) مع تغليف حراري</li>
                  <li>• تغليف مقاوم للرطوبة</li>
                  <li>• وضع علامات وبيانات واضحة</li>
                  <li>• الامتثال للوائح الاستيراد</li>
                </ul>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-md text-right">
                <h4 className="text-lg font-semibold mb-3" style={{ color: '#224434' }}>تحميل الحاويات</h4>
                <ul className="space-y-2 text-sm" style={{ color: '#224434' }}>
                  <li>• التبريد المسبق للحاويات المبردة</li>
                  <li>• تحميل منهجي لتحقيق أقصى استفادة من السعة</li>
                  <li>• اعتبارات دوران الهواء</li>
                  <li>• توزيع الوزن لضمان الاستقرار</li>
                  <li>• الفحص النهائي قبل الختم</li>
                </ul>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Lead Times & Planning */}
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
            <h2 className="text-3xl font-display font-bold mb-6" style={{ color: '#224434' }}>المواعيد النهائية والتخطيط</h2>
            <div className="bg-neutral-sand p-6 rounded-lg">
              <div className="space-y-4" style={{ color: '#224434' }}>
                <div>
                  <h4 className="font-semibold mb-2" style={{ color: '#224434' }}>المنتجات المجمدة:</h4>
                  <p className="text-sm">
                    المهلة المعتادة هي ٢-٣ أسابيع من تأكيد الطلب إلى الشحن، بالإضافة إلى وقت العبور (١٠-٣٠ يوماً حسب الوجهة). متوفر على مدار العام.
                  </p>
                </div>
                <div>
                  <h4 className="font-semibold mb-2" style={{ color: '#224434' }}>المنتجات الطازجة:</h4>
                  <p className="text-sm">
                    المهلة هي ٧-١٠ أيام من الحصاد إلى الشحن. يختلف التوافر الموسمي حسب المنتج. يوصى بالتخطيط المسبق خلال مواسم الذروة.
                  </p>
                </div>
                <div>
                  <h4 className="font-semibold mb-2" style={{ color: '#224434' }}>معالجة الوثائق:</h4>
                  <p className="text-sm">
                    يتم إعداد وثائق التصدير عادةً في غضون ٢-٣ أيام عمل. نحن نعمل بكفاءة لتقليل التأخير وضمان التخليص الجمركي السلس.
                  </p>
                </div>
              </div>
              <div className="mt-6 border-t border-neutral-border pt-4">
                <p className="text-sm font-medium" style={{ color: '#D67030' }}>
                  💡 نصيحة: خطط للطلبات مسبقاً، خاصة خلال مواسم الحصاد القصوى أو قبل الأعياد الكبرى، لضمان استمرارية التوريد.
                </p>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* CTA */}
      <section className="py-16 text-white" style={{ backgroundColor: '#224434' }}>
        <Container>
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl font-display font-bold mb-4 text-white">هل تحتاج إلى مساعدة في الشحن؟</h2>
            <p className="mb-8 text-white" style={{ opacity: 0.9 }}>
              فريق اللوجستيات لدينا هنا للمساعدة في تخطيط المسارات، واختيار شروط الإنكوتيرمز، ومتطلبات التوثيق، وتنسيق الشحن.
            </p>
            <p className="text-lg font-medium text-white" style={{ opacity: 0.9 }}>
              اتصل بنا لمناقشة احتياجاتك اللوجستية المحددة والحصول على توصيات شحن شخصية.
            </p>
          </div>
        </Container>
      </section>
    </div>
  );
};

export default LogisticsAr;

