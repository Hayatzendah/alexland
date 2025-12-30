import Container from '@components/common/Container';
import SEO from '@components/seo/SEO';
import { pageSEO } from '@components/seo/seoConfig';

const Logistics = () => {
  const incoterms = [
    {
      term: 'FOB (Free On Board)',
      description: 'Seller delivers goods on board the vessel. Buyer bears all costs and risks from that point.',
      bestFor: 'Buyers with established shipping arrangements',
    },
    {
      term: 'CIF (Cost, Insurance, Freight)',
      description: 'Seller pays costs, insurance, and freight to destination port. Risk transfers when goods are on board.',
      bestFor: 'Buyers preferring comprehensive shipping arrangement',
    },
    {
      term: 'CFR (Cost and Freight)',
      description: 'Seller pays cost and freight to destination. Buyer arranges insurance and bears risk after loading.',
      bestFor: 'Buyers managing their own insurance',
    },
    {
      term: 'EXW (Ex Works)',
      description: 'Buyer collects from seller premises and handles all shipping, costs, and risks.',
      bestFor: 'Buyers with complete shipping control',
    },
  ];

  const workflowSteps = [
    { step: 1, title: 'Inquiry & Specification', description: 'Contact us with product requirements, quantities, and destination' },
    { step: 2, title: 'Quotation', description: 'Receive detailed quote including product specs, pricing, and Incoterms options' },
    { step: 3, title: 'Order Confirmation', description: 'Agree on terms, confirm order, and arrange payment method' },
    { step: 4, title: 'Production & Quality Control', description: 'Products are processed, tested, and prepared according to specifications' },
    { step: 5, title: 'Documentation Preparation', description: 'All export documents are prepared and verified' },
    { step: 6, title: 'Container Loading & Shipment', description: 'Products loaded in temperature-controlled containers and shipped' },
    { step: 7, title: 'Delivery & Support', description: 'Track shipment and receive all documentation for customs clearance' },
  ];

  return (
    <>
      <SEO {...pageSEO.logistics} />

      {/* Page Header */}
      <section className="text-white py-16" style={{ backgroundColor: '#224434' }}>
        <Container>
          <h1 className="text-4xl md:text-5xl font-display font-bold mb-4 text-white">Export Logistics</h1>
          <p className="text-lg text-white max-w-2xl" style={{ opacity: 0.9 }}>
            Reliable shipping, flexible Incoterms, and comprehensive export support from Alexandria to your destination.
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
            <h2 className="text-3xl font-display font-bold mb-6" style={{ color: '#224434' }}>Shipping Methods</h2>
            <div className="space-y-6">
              {/* Reefer Containers */}
              <div className="bg-neutral-sand p-6 rounded-lg">
                <h3 className="text-xl font-display font-semibold mb-3" style={{ color: '#224434' }}>
                  🚢 Reefer Container Shipping (Primary Method)
                </h3>
                <p className="mb-4" style={{ color: '#224434' }}>
                  Temperature-controlled refrigerated containers are our primary shipping method for frozen products and fresh produce requiring cold chain management.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="font-semibold mb-2" style={{ color: '#224434' }}>Frozen Products:</p>
                    <ul className="space-y-1" style={{ color: '#224434' }}>
                      <li>• Maintained at -18°C or below</li>
                      <li>• 20ft or 40ft reefer containers</li>
                      <li>• Continuous temperature monitoring</li>
                      <li>• Ideal for long-distance shipping</li>
                    </ul>
                  </div>
                  <div>
                    <p className="font-semibold mb-2" style={{ color: '#224434' }}>Fresh Produce:</p>
                    <ul className="space-y-1" style={{ color: '#224434' }}>
                      <li>• Temperature set per product (0-6°C)</li>
                      <li>• Humidity and ventilation control</li>
                      <li>• 40ft high cube containers typical</li>
                      <li>• Fast shipping schedules preferred</li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Air Cargo */}
              <div className="bg-white border-2 border-neutral-border p-6 rounded-lg">
                <h3 className="text-xl font-display font-semibold mb-3" style={{ color: '#224434' }}>
                  ✈️ Air Cargo (Available on Request)
                </h3>
                <p className="mb-3" style={{ color: '#224434' }}>
                  For urgent shipments, premium fresh products, or smaller quantities, air freight options are available from Cairo International Airport.
                </p>
                <p className="text-sm italic" style={{ color: '#224434' }}>
                  * Air cargo pricing and availability depend on route, season, and product type. Contact us for specific requirements.
                </p>
              </div>

              {/* Land Transportation */}
              <div className="bg-white border-2 border-neutral-border p-6 rounded-lg">
                <h3 className="text-xl font-display font-semibold mb-3" style={{ color: '#224434' }}>
                  🚛 Land Transportation (Overland Shipping)
                </h3>
                <p className="mb-4" style={{ color: '#224434' }}>
                  For regional destinations and neighboring countries, we offer reliable land transportation services using refrigerated trucks and temperature-controlled vehicles.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="font-semibold mb-2" style={{ color: '#224434' }}>Advantages:</p>
                    <ul className="space-y-1" style={{ color: '#224434' }}>
                      <li>• Cost-effective for regional shipping</li>
                      <li>• Faster transit times for nearby destinations</li>
                      <li>• Direct delivery to destination</li>
                      <li>• Flexible scheduling</li>
                    </ul>
                  </div>
                  <div>
                    <p className="font-semibold mb-2" style={{ color: '#224434' }}>Suitable For:</p>
                    <ul className="space-y-1" style={{ color: '#224434' }}>
                      <li>• Neighboring countries and regions</li>
                      <li>• Fresh produce with short shelf life</li>
                      <li>• Medium to large quantities</li>
                      <li>• Temperature-controlled products</li>
                    </ul>
                  </div>
                </div>
                <p className="text-sm italic mt-4" style={{ color: '#224434' }}>
                  * Land transportation routes and pricing depend on destination, product type, and quantity. Contact us for specific route availability and quotes.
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
            <h2 className="text-3xl font-display font-bold mb-6" style={{ color: '#224434' }}>Understanding Incoterms</h2>
            <p className="mb-8" style={{ color: '#224434' }}>
              Incoterms define responsibilities between buyer and seller for shipping costs, risks, and logistics. We support all major Incoterms and can help you select the best option for your needs.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {incoterms.map((item, index) => (
                <div key={index} className="bg-white p-6 rounded-lg shadow-md">
                  <h3 className="text-lg font-display font-semibold mb-2" style={{ color: '#224434' }}>{item.term}</h3>
                  <p className="text-sm mb-3" style={{ color: '#224434' }}>{item.description}</p>
                  <p className="text-xs font-medium" style={{ color: '#D67030' }}>
                    <strong>Best for:</strong> {item.bestFor}
                  </p>
                </div>
              ))}
            </div>
            <div className="mt-6 p-4 rounded-lg text-center" style={{ backgroundColor: '#D67030' }}>
              <p className="text-sm text-white">
                <strong>Need help choosing?</strong> Our logistics team can recommend the most cost-effective Incoterm for your destination and order size.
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
              Export Process: From Inquiry to Delivery
            </h2>
            <div className="space-y-6">
              {workflowSteps.map((item) => (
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
            <h2 className="text-3xl font-display font-bold mb-6" style={{ color: '#224434' }}>Packaging & Container Loading</h2>
            <p className="mb-6" style={{ color: '#224434' }}>
              Proper packaging and careful container loading are essential for product integrity during international shipping.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white p-6 rounded-lg shadow-md">
                <h4 className="text-lg font-semibold mb-3" style={{ color: '#224434' }}>Packaging Standards</h4>
                <ul className="space-y-2 text-sm" style={{ color: '#224434' }}>
                  <li>• Export-grade cartons and materials</li>
                  <li>• Pallet loading with stretch wrap</li>
                  <li>• Moisture-resistant packaging</li>
                  <li>• Clear labeling and marking</li>
                  <li>• Compliance with import regulations</li>
                </ul>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-md">
                <h4 className="text-lg font-semibold mb-3" style={{ color: '#224434' }}>Container Loading</h4>
                <ul className="space-y-2 text-sm" style={{ color: '#224434' }}>
                  <li>• Pre-cooling of reefer containers</li>
                  <li>• Systematic loading to maximize capacity</li>
                  <li>• Air circulation considerations</li>
                  <li>• Weight distribution for stability</li>
                  <li>• Final inspection before sealing</li>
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
            <h2 className="text-3xl font-display font-bold mb-6" style={{ color: '#224434' }}>Lead Times & Planning</h2>
            <div className="bg-neutral-sand p-6 rounded-lg">
              <div className="space-y-4" style={{ color: '#224434' }}>
                <div>
                  <h4 className="font-semibold mb-2" style={{ color: '#224434' }}>Frozen Products:</h4>
                  <p className="text-sm">
                    Typical lead time is 2-3 weeks from order confirmation to shipment, plus transit time (10-30 days depending on destination). Year-round availability.
                  </p>
                </div>
                <div>
                  <h4 className="font-semibold mb-2" style={{ color: '#224434' }}>Fresh Produce:</h4>
                  <p className="text-sm">
                    Lead time is 7-10 days from harvest to shipment. Seasonal availability varies by product. Advance planning recommended during peak seasons.
                  </p>
                </div>
                <div>
                  <h4 className="font-semibold mb-2" style={{ color: '#224434' }}>Documentation Processing:</h4>
                  <p className="text-sm">
                    Export documentation typically prepared within 2-3 business days. We work efficiently to minimize delays and ensure smooth customs clearance.
                  </p>
                </div>
              </div>
              <div className="mt-6 border-t border-neutral-border pt-4">
                <p className="text-sm font-medium" style={{ color: '#D67030' }}>
                  💡 Pro Tip: Plan orders in advance, especially during peak harvest seasons or before major holidays, to ensure supply continuity.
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
            <h2 className="text-3xl font-display font-bold mb-4 text-white">Need Shipping Assistance?</h2>
            <p className="mb-8 text-white" style={{ opacity: 0.9 }}>
              Our logistics team is here to help with route planning, Incoterms selection, documentation requirements, and shipping coordination.
            </p>
            <p className="text-lg font-medium text-white" style={{ opacity: 0.9 }}>
              Contact us to discuss your specific logistics needs and receive personalized shipping recommendations.
            </p>
          </div>
        </Container>
      </section>
    </>
  );
};

export default Logistics;
