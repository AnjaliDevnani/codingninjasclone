import { ImageWithFallback } from './figma/ImageWithFallback';
import { Badge } from './ui/badge';
import { Calendar, Users } from 'lucide-react';

const executiveProfiles = [
  {
    id: 1,
    name: "CEO at HCL",
    image: "https://images.unsplash.com/photo-1701463387028-3947648f1337?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBidXNpbmVzcyUyMHBvcnRyYWl0JTIwQ0VPJTIwaGVhZHNob3R8ZW58MXx8fHwxNzU5ODcyMzgwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
  },
  {
    id: 2,
    name: "Founder at Paytm",
    image: "https://images.unsplash.com/photo-1758691737610-1f18e008f5f2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMGV4ZWN1dGl2ZSUyMHByb2Zlc3Npb25hbCUyMHBvcnRyYWl0JTIwZmVtYWxlfGVufDF8fHx8MTc1OTg3MjM4NHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
  },
  {
    id: 3,
    name: "Tech Founder",
    image: "https://images.unsplash.com/photo-1674736384543-9842d8ac7484?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWNoJTIwc3RhcnR1cCUyMGZvdW5kZXIlMjBwb3J0cmFpdCUyMG1hbGV8ZW58MXx8fHwxNzU5ODcyMzg3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
  },
  {
    id: 4,
    name: "Executive at Tech Corp",
    image: "https://images.unsplash.com/photo-1758599543120-4e462429a4d7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb3Jwb3JhdGUlMjBleGVjdXRpdmUlMjBoZWFkc2hvdCUyMHdvbWFufGVufDF8fHx8MTc1OTg3MjM4OXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
  },
  {
    id: 5,
    name: "Business Leader",
    image: "https://images.unsplash.com/photo-1742981365880-698cfb84492d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMGxlYWRlciUyMGV4ZWN1dGl2ZSUyMHBvcnRyYWl0JTIwSW5kaWFufGVufDF8fHx8MTc1OTg3MjM5Mnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
  },
  {
    id: 6,
    name: "VP Engineering",
    image: "https://images.unsplash.com/photo-1701463387028-3947648f1337?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBidXNpbmVzcyUyMHBvcnRyYWl0JTIwQ0VPJTIwaGVhZHNob3R8ZW58MXx8fHwxNzU5ODcyMzgwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
  }
];

export function TenXUnlockSection() {
  // Duplicate the profiles for seamless loop
  const duplicatedProfiles = [...executiveProfiles, ...executiveProfiles];

  return (
    <section id="tenx-unlock-section" className="bg-white py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Timeline Line */}
        <div className="absolute left-8 top-0 bottom-0 w-1 bg-orange-600 z-10"></div>
        
        {/* Content aligned to the right of timeline */}
        <div className="ml-20">
          {/* Section Header */}
          <div className="mb-12">
            <h2 className="text-3xl lg:text-4xl font-semibold text-gray-900 mb-4">
              <span className="text-orange-600">10X</span> Unlock learning, career opportunities & success from X to{' '}
              <span className="text-orange-600">10X</span>
            </h2>
            <p className="text-lg text-gray-600">
              Industry Expert Sessions • CXO Café • Tech Conference
            </p>
          </div>

          {/* Three Cards Vertically Stacked */}
          <div className="flex flex-col items-center space-y-12 max-w-2xl mx-auto">
            {/* Card 1 - Mentorship */}
            <div className="w-full bg-white border border-gray-200 rounded-xl shadow-lg p-6 space-y-4 animate-fade-up-delay-0">
              <Badge className="bg-orange-600 text-white px-3 py-1 w-fit">
                Mentorship
              </Badge>
              <div className="relative">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1512238972088-8acb84db0771?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdHVkZW50cyUyMGxlYXJuaW5nJTIwbWVudG9yc2hpcCUyMGNsYXNzcm9vbXxlbnwxfHx8fDE3NTk4NzIzNzd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                  alt="Students learning in mentorship session"
                  className="w-full h-48 object-cover rounded-lg"
                />
              </div>
            </div>

            {/* Card 2 - Learn from CXOs */}
            <div className="w-full bg-white border border-gray-200 rounded-xl shadow-lg p-6 space-y-4 animate-fade-up-delay-1">
              <h3 className="text-xl font-semibold text-gray-900">
                Learn from CXOs, founders & more
              </h3>
              <p className="text-gray-600">
                Gain insights from leaders at top companies like HCL, Paytm, and more.
              </p>
              
              {/* Scrolling Avatars */}
              <div className="relative overflow-hidden h-16 rounded-lg bg-gray-50">
                <div className="absolute inset-0 flex items-center">
                  <div className="flex space-x-4 animate-scroll-avatars">
                    {duplicatedProfiles.map((profile, index) => (
                      <div key={`${profile.id}-${index}`} className="flex-shrink-0">
                        <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-orange-100">
                          <ImageWithFallback
                            src={profile.image}
                            alt={profile.name}
                            className="w-full h-full object-cover"
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Two Additional Blocks Below CXOs Card */}
            <div className="w-full grid md:grid-cols-2 gap-6 mt-8">
              {/* Block 1 - Hands-on workshops */}
              <div className="bg-white border border-gray-200 rounded-xl shadow-lg p-6 space-y-4 animate-fade-up-block">
                <h3 className="text-xl font-semibold text-gray-900">
                  Hands-on workshops
                </h3>
                <p className="text-gray-600">
                  Learn latest tools, make open source contributions and more!
                </p>
                {/* Decorative underline */}
                <div className="w-16 h-1 bg-gradient-to-r from-orange-500 to-orange-300 rounded-full"></div>
              </div>

              {/* Block 2 - Partner events */}
              <div className="bg-white border border-gray-200 rounded-xl shadow-lg p-6 space-y-4 animate-fade-up-block">
                <div className="flex items-start space-x-3">
                  <div className="p-2 bg-orange-100 rounded-lg">
                    <Calendar className="w-5 h-5 text-orange-600" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold text-gray-900">
                      Partner events with clubs from IITs, IIMs
                    </h3>
                  </div>
                </div>
              </div>
            </div>

            {/* Card 3 - Success Message */}
            <div className="w-full bg-white border border-gray-200 rounded-xl shadow-lg p-6 space-y-4 animate-fade-up-delay-2">
              <h3 className="text-xl font-semibold text-gray-900">
                Unlock learning, career opportunities & success from X to{' '}
                <span className="text-orange-600">10X</span>.
              </h3>
              <p className="text-gray-600">
                Industry Expert Sessions • CXO Café • Tech Conference.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}