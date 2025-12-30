import Container from '@components/common/Container';
import SEO from '@components/seo/SEO';
import { pageSEO } from '@components/seo/seoConfig';

const Quality = () => {
  return (
    <>
      <SEO {...pageSEO.quality} />

      {/* Page Header */}
      <section className="text-white py-16" style={{ backgroundColor: '#224434' }}>
        <Container>
          <h1 className="text-4xl md:text-5xl font-display font-bold mb-4 text-white">Quality & Compliance</h1>
          <p className="text-lg text-white max-w-2xl" style={{ opacity: 0.9 }}>
            Our commitment to food safety, quality assurance, and international compliance standards.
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
            <h2 className="text-3xl font-display font-bold mb-6" style={{ color: '#224434' }}>HACCP-Based Approach</h2>
            <p className="leading-relaxed mb-6" style={{ color: '#224434' }}>
              All our products are processed in HACCP-certified facilities following internationally recognized food
              safety principles. Our Hazard Analysis and Critical Control Points (HACCP) system ensures systematic
              identification and control of potential food safety hazards throughout the production process.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
              <div className="bg-neutral-sand p-6 rounded-lg">
                <h3 className="text-xl font-display font-semibold mb-4" style={{ color: '#224434' }}>Our HACCP Process</h3>
                <ul className="space-y-3" style={{ color: '#224434' }}>
                  <li className="flex items-start">
                    <span className="font-bold mr-2" style={{ color: '#D67030' }}>1.</span>
                    <span><strong>Hazard Analysis:</strong> Identify biological, chemical, and physical hazards</span>
                  </li>
                  <li className="flex items-start">
                    <span className="font-bold mr-2" style={{ color: '#D67030' }}>2.</span>
                    <span><strong>Critical Control Points:</strong> Determine critical stages requiring control</span>
                  </li>
                  <li className="flex items-start">
                    <span className="font-bold mr-2" style={{ color: '#D67030' }}>3.</span>
                    <span><strong>Limits & Monitoring:</strong> Establish and monitor critical limits</span>
                  </li>
                  <li className="flex items-start">
                    <span className="font-bold mr-2" style={{ color: '#D67030' }}>4.</span>
                    <span><strong>Corrective Actions:</strong> Define procedures when deviations occur</span>
                  </li>
                  <li className="flex items-start">
                    <span className="font-bold mr-2" style={{ color: '#D67030' }}>5.</span>
                    <span><strong>Verification:</strong> Regular verification and system review</span>
                  </li>
                  <li className="flex items-start">
                    <span className="font-bold mr-2" style={{ color: '#D67030' }}>6.</span>
                    <span><strong>Documentation:</strong> Maintain complete records and documentation</span>
                  </li>
                </ul>
              </div>
              <div>
                <img
                  src="/images/Untitled design (3).jpg"
                  alt="HACCP Quality Assurance"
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
            <h2 className="text-3xl font-display font-bold mb-6" style={{ color: '#224434' }}>Complete Traceability</h2>
            <p className="leading-relaxed mb-6" style={{ color: '#224434' }}>
              We maintain comprehensive traceability systems that track products from farm origin through processing,
              storage, and export. Each batch is fully documented, allowing quick identification of source farms,
              processing dates, and handling history.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white p-6 rounded-lg shadow-md">
                <h4 className="text-lg font-semibold mb-3" style={{ color: '#224434' }}>Farm to Processing</h4>
                <ul className="space-y-2 text-sm" style={{ color: '#224434' }}>
                  <li>• Grower identification and farm records</li>
                  <li>• Harvest date and field location</li>
                  <li>• Transportation documentation</li>
                  <li>• Receiving inspection records</li>
                </ul>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-md">
                <h4 className="text-lg font-semibold mb-3" style={{ color: '#224434' }}>Processing to Port</h4>
                <ul className="space-y-2 text-sm" style={{ color: '#224434' }}>
                  <li>• Production batch numbers</li>
                  <li>• Quality control test results</li>
                  <li>• Storage and handling records</li>
                  <li>• Shipping and export documentation</li>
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
            <h2 className="text-3xl font-display font-bold mb-6" style={{ color: '#224434' }}>Quality Checks</h2>
            <p className="leading-relaxed mb-6" style={{ color: '#224434' }}>
              Our multi-stage quality control process ensures only export-grade products reach our customers:
            </p>
            <div className="space-y-4">
              <div className="pl-4" style={{ borderLeft: '4px solid #D67030' }}>
                <h4 className="font-semibold mb-2" style={{ color: '#224434' }}>Raw Material Inspection</h4>
                <p className="text-sm" style={{ color: '#224434' }}>
                  Visual inspection, size sorting, defect removal, and quality grading upon receipt from farms.
                </p>
              </div>
              <div className="pl-4" style={{ borderLeft: '4px solid #D67030' }}>
                <h4 className="font-semibold mb-2" style={{ color: '#224434' }}>Processing Controls</h4>
                <p className="text-sm" style={{ color: '#224434' }}>
                  Temperature monitoring, hygiene standards, equipment calibration, and in-process quality checks.
                </p>
              </div>
              <div className="pl-4" style={{ borderLeft: '4px solid #D67030' }}>
                <h4 className="font-semibold mb-2" style={{ color: '#224434' }}>Final Product Testing</h4>
                <p className="text-sm" style={{ color: '#224434' }}>
                  Appearance, size consistency, weight accuracy, microbiological screening, and packaging integrity.
                </p>
              </div>
              <div className="pl-4" style={{ borderLeft: '4px solid #D67030' }}>
                <h4 className="font-semibold mb-2" style={{ color: '#224434' }}>Pre-Shipment Verification</h4>
                <p className="text-sm" style={{ color: '#224434' }}>
                  Final inspection before container loading, temperature checks, and documentation review.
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
            <h2 className="text-3xl font-display font-bold mb-6" style={{ color: '#224434' }}>Certifications & Documentation</h2>
            <p className="leading-relaxed mb-6" style={{ color: '#224434' }}>
              We work with ISO 22000 food safety management systems and GlobalG.A.P. certified suppliers where
              applicable. All necessary export documentation is prepared professionally and provided with each shipment.
            </p>
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h4 className="text-lg font-semibold mb-4" style={{ color: '#224434' }}>Available Documentation</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm" style={{ color: '#224434' }}>
                <div>
                  <p className="font-medium mb-2" style={{ color: '#224434' }}>Standard Documents:</p>
                  <ul className="space-y-1">
                    <li>• Certificate of Analysis</li>
                    <li>• Phytosanitary Certificate</li>
                    <li>• Health Certificate</li>
                    <li>• Certificate of Origin</li>
                  </ul>
                </div>
                <div>
                  <p className="font-medium mb-2" style={{ color: '#224434' }}>Upon Request:</p>
                  <ul className="space-y-1">
                    <li>• HACCP certificates</li>
                    <li>• ISO 22000 documentation</li>
                    <li>• Third-party audit reports</li>
                    <li>• Additional certifications</li>
                  </ul>
                </div>
              </div>
              <p className="text-xs mt-4 italic" style={{ color: '#224434' }}>
                * Specific certifications and documentation vary by product and destination. Contact us for detailed
                requirements.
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
            <h2 className="text-3xl font-display font-bold mb-6 text-white">Continuous Improvement</h2>
            <p className="leading-relaxed mb-6 text-white" style={{ opacity: 0.9 }}>
              We believe quality is not a destination but a continuous journey. Our team regularly reviews processes,
              implements best practices, and stays current with evolving international food safety standards.
            </p>
            <div className="p-8 rounded-lg" style={{ backgroundColor: '#D67030' }}>
              <p className="text-lg font-medium mb-4 text-white">
                Quality is our priority, and transparency is our commitment.
              </p>
              <p className="text-white" style={{ opacity: 0.9 }}>
                Contact us to learn more about our quality assurance processes, certifications, or to request specific
                documentation for your market.
              </p>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
};

export default Quality;
