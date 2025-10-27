import nsdcCertificate from 'figma:asset/4ca29e7729a3454315c9eed001ecfcd0cdf06ca2.png';

export function NSdcCertificationSection() {
  return (
    <section id="nsdc-certification-section" className="bg-white py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Two-column layout with equal width */}
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          
          {/* Left Column - Certificate Image */}
          <div className="flex justify-center lg:justify-end animate-slide-in-from-left">
            <div className="bg-white border border-gray-200 rounded-xl p-6 max-w-lg w-full" style={{ boxShadow: '0 2px 8px rgba(0, 0, 0, 0.05)' }}>
              <img
                src={nsdcCertificate}
                alt="NSDC Certificate of Partnership - Sunrise Mentors Private Limited (Coding Ninjas)"
                className="w-full h-auto object-contain"
              />
            </div>
          </div>

          {/* Right Column - Text Content */}
          <div className="flex items-center justify-start animate-slide-in-from-right pl-0 lg:pl-12">
            <div className="text-center lg:text-left max-w-lg">
              <p className="text-xl lg:text-2xl font-medium leading-relaxed" style={{ color: '#1A1A1A', lineHeight: '1.5' }}>
                We are an approved training partner of NSDC under their scheme for market-led fee-based services.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}