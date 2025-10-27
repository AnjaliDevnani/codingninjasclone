export function ImportantLinksFooter() {
  const categories = [
    "Job Bootcamp for professionals",
    "IIT Certifications for Professionals", 
    "IIT Certifications for Students",
    "Our New Launches",
    "We accept payments using:"
  ];

  const courseLinks = [
    "Web Development Bootcamp (MERN & Springboot)",
    "Data Analytics Job Bootcamp",
    "PG Certification in Data Analytics by E&ICT Academy, IIT Guwahati",
    "PG Certification in Data Science by E&ICT Academy, IIT Guwahati",
    "Generative AI for Non-Tech Professionals by IITM Pravartak, TBI IIT Madras",
    "Training and Internship Certification in Data Analytics by E&ICT Academy, IIT Guwahati",
    "Training and Internship Certification in Advanced DSA by IITM Pravartak, TBI IIT Madras",
    "Training and Internship Certification in Full Stack Web Development with Generative AI + DSA by IITM Pravartak, TBI IIT Madras",
    "Advanced Certification in GenAI & Multi Agent Systems"
  ];

  const PaymentLogo = ({ name, bgColor = "bg-white" }: { name: string; bgColor?: string }) => (
    <div className={`${bgColor} rounded px-2 py-1 text-xs font-semibold text-gray-800 h-6 flex items-center justify-center min-w-16`}>
      {name}
    </div>
  );

  return (
    <footer className="bg-black text-white py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Title */}
        <h2 className="text-xl font-semibold mb-12">Important Links</h2>
        
        {/* Two Column Layout */}
        <div className="grid lg:grid-cols-2 gap-12 mb-16">
          
          {/* Left Column - Categories */}
          <div className="space-y-6">
            {categories.map((category, index) => (
              <div key={index} className="space-y-3">
                <h3 className="text-sm font-normal opacity-90 leading-relaxed">
                  {category}
                </h3>
                
                {/* Payment logos section */}
                {category === "We accept payments using:" && (
                  <div className="space-y-3">
                    <div className="flex flex-wrap gap-2 items-center">
                      <PaymentLogo name="VISA" bgColor="bg-blue-600 text-white" />
                      <PaymentLogo name="PayPal" bgColor="bg-blue-500 text-white" />
                      <PaymentLogo name="RuPay" bgColor="bg-green-600 text-white" />
                      <PaymentLogo name="No Cost EMI" bgColor="bg-orange-500 text-white" />
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="bg-blue-600 text-white rounded px-3 py-1 text-xs font-semibold h-6 flex items-center">
                        Razorpay
                      </div>
                      <span className="text-xs text-gray-400">100% safe & secure payment</span>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Right Column - Course Links */}
          <div className="space-y-4">
            {courseLinks.map((link, index) => (
              <a
                key={index}
                href="#"
                className="block text-sm text-gray-400 leading-relaxed hover:text-orange-500 hover:underline transition-colors duration-200"
              >
                {link}
              </a>
            ))}
          </div>
        </div>

        {/* Divider Line */}
        <hr className="border-t border-gray-800" />
      </div>
    </footer>
  );
}