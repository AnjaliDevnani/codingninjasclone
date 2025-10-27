import { Check, X, ArrowUp } from "lucide-react";
import { Button } from "./ui/button";
import { Card, CardContent } from "./ui/card";

export function CodingNinjasAdvantage() {
  const features = [
    {
      feature: "Structured + problem solving based",
      codingNinjas: true,
      others: false
    },
    {
      feature: "Fastest 1:1 doubt support",
      codingNinjas: true,
      others: false
    },
    {
      feature: "Integrated prep platform",
      codingNinjas: true,
      others: false
    },
    {
      feature: "Profiles highlighted on Naukri",
      codingNinjas: true,
      others: false
    }
  ];

  return (
    <section className="relative pt-0 pb-32 px-4 sm:px-6 lg:px-8 min-h-screen flex items-center justify-center"
      style={{
        background: 'linear-gradient(to bottom, #0B0D13, #0E0F14)'
      }}>
      
      {/* Background Grid Pattern */}
      <div className="absolute inset-0 opacity-15">
        <div className="absolute inset-0" style={{
          backgroundImage: `
            linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)
          `,
          backgroundSize: '20px 20px'
        }}></div>
      </div>
      
      {/* Soft inner glow */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute inset-0" style={{
          background: 'radial-gradient(ellipse at center, rgba(255,255,255,0.1) 0%, transparent 70%)'
        }}></div>
      </div>

      <div className="relative max-w-5xl mx-auto w-full">
        {/* Section Title */}
        <div className="text-center mt-16 mb-16">
          <h2 className="text-lg font-medium text-[#1876F2] tracking-wide text-[24px]">
            The Coding Ninjas advantage
          </h2>
        </div>

        {/* Comparison Table Card */}
        <Card className="bg-transparent border border-[#222222] shadow-2xl rounded-xl overflow-hidden">
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-[#222222]">
                    <th className="text-left p-8 text-white font-medium w-1/2">
                      {/* Empty header for features column */}
                    </th>
                    <th className="text-center p-8 w-1/4">
                      <div className="flex flex-col items-center space-y-2">
                        <div className="text-white font-bold text-lg">Coding Ninjas</div>
                        <div className="w-8 h-8 bg-orange-600 rounded flex items-center justify-center">
                          <span className="text-white text-xs font-bold">CN</span>
                        </div>
                      </div>
                    </th>
                    <th className="text-center p-8 text-gray-400 font-medium text-lg w-1/4">
                      Other courses
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {features.map((row, index) => (
                    <tr key={index} className="border-b border-[#222222] last:border-b-0">
                      <td className="p-8 text-white font-medium text-lg">
                        {row.feature}
                      </td>
                      <td className="p-8 text-center">
                        {row.codingNinjas ? (
                          <div className="w-6 h-6 bg-[#9AFF75] rounded-full flex items-center justify-center mx-auto">
                            <Check className="h-4 w-4 text-black" />
                          </div>
                        ) : (
                          <X className="h-6 w-6 text-[#555555] mx-auto" />
                        )}
                      </td>
                      <td className="p-8 text-center">
                        {row.others ? (
                          <div className="w-6 h-6 bg-[#9AFF75] rounded-full flex items-center justify-center mx-auto">
                            <Check className="h-4 w-4 text-black" />
                          </div>
                        ) : (
                          <X className="h-6 w-6 text-[#555555] mx-auto" />
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              
              {/* Bottom Comparison Rows */}
              <div className="border-t border-[#222222] bg-[#111111]">
                <div className="grid grid-cols-3 text-center">
                  <div className="p-6">
                    {/* Empty cell for features column */}
                  </div>
                  <div className="p-6 border-l border-[#222222]">
                    <div className="space-y-1">
                      <div className="text-transparent bg-clip-text bg-gradient-to-r from-[#FF6600] to-[#FF9E47] font-bold text-lg">
                        Coding Ninjas
                      </div>
                      <div className="text-[#9AFF75] text-sm">
                        Your dream role, faster and with confidence!
                      </div>
                    </div>
                  </div>
                  <div className="p-6 border-l border-[#222222]">
                    <div className="space-y-1">
                      <div className="text-[#555555] font-bold text-lg">
                        Others
                      </div>
                      <div className="text-[#666666] text-sm">
                        Average role, under-confident
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Explore Button */}
        <div className="text-center mt-12">
          <Button className="bg-[#FF6600] hover:bg-[#E55A00] text-white font-bold px-8 py-3 text-lg rounded-lg transition-all duration-300 hover:shadow-lg hover:shadow-orange-600/25">
            Explore offerings
            <ArrowUp className="ml-2 h-5 w-5 rotate-45" />
          </Button>
        </div>
      </div>
    </section>
  );
}