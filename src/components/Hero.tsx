import { CheckCircle, ChevronDown } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Card, CardContent } from "./ui/card";
import { RadioGroup, RadioGroupItem } from "./ui/radio-group";
import { Label } from "./ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Checkbox } from "./ui/checkbox";
import { useState } from "react";

export function Hero() {
  const [selectedExperience, setSelectedExperience] = useState("");
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    topic: "",
    consent: false
  });

  const handleInputChange = (field: string, value: string | boolean) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <section className="relative bg-[#0D0D0D] py-20 min-h-screen flex items-center">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle, #ffffff 1px, transparent 1px)`,
          backgroundSize: '24px 24px'
        }}></div>
      </div>
      
      {/* Diagonal particles overlay */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          background: `linear-gradient(45deg, transparent 40%, rgba(255,255,255,0.1) 50%, transparent 60%)`
        }}></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <div className="space-y-6">
              <h1 className="text-5xl lg:text-6xl font-bold text-white leading-tight">
                Get the tech career you deserve. Faster.
              </h1>
              <p className="text-xl text-[#B3B3B3] leading-relaxed">
                Join 1.5 lakh+ learners who've accelerated their tech careers with our industry-focused courses and placement support.
              </p>
            </div>

            {/* Stats with Check Icons */}
            <div className="space-y-4 pt-6">
              <div className="flex items-center space-x-4">
                <div className="w-6 h-6 bg-[#9AFF75] rounded-full flex items-center justify-center flex-shrink-0">
                  <CheckCircle className="w-4 h-4 text-black" fill="currentColor" />
                </div>
                <span className="text-[#B3B3B3] text-lg">128% average hike via our placement cell</span>
              </div>
              <div className="flex items-center space-x-4">
                <div className="w-6 h-6 bg-[#9AFF75] rounded-full flex items-center justify-center flex-shrink-0">
                  <CheckCircle className="w-4 h-4 text-black" fill="currentColor" />
                </div>
                <span className="text-[#B3B3B3] text-lg">1.5 Lac+ learners cracked top tech companies</span>
              </div>
              <div className="flex items-center space-x-4">
                <div className="w-6 h-6 bg-[#9AFF75] rounded-full flex items-center justify-center flex-shrink-0">
                  <CheckCircle className="w-4 h-4 text-black" fill="currentColor" />
                </div>
                <span className="text-[#B3B3B3] text-lg">1,400+ alumni in MAANG & 103 unicorn startups</span>
              </div>
            </div>
          </div>

          {/* Right Content - Lead Capture Form */}
          <div className="flex justify-center lg:justify-end">
            <Card className="w-full max-w-md bg-white shadow-2xl rounded-xl">
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-6">
                  Let's find the right course for you
                </h3>
                
                <form className="space-y-6">
                  {/* Experience Radio Group */}
                  <div className="space-y-3">
                    <Label className="text-base font-semibold text-gray-900">Experience</Label>
                    <RadioGroup value={selectedExperience} onValueChange={setSelectedExperience}>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="working-tech" id="working-tech" />
                        <Label htmlFor="working-tech" className="text-sm text-gray-700">
                          Working Professional - Technical Roles
                        </Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="working-non-tech" id="working-non-tech" />
                        <Label htmlFor="working-non-tech" className="text-sm text-gray-700">
                          Working Professional - Non Technical
                        </Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="college-final" id="college-final" />
                        <Label htmlFor="college-final" className="text-sm text-gray-700">
                          College Student - Final Year
                        </Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="college-early" id="college-early" />
                        <Label htmlFor="college-early" className="text-sm text-gray-700">
                          College Student - 1st to Pre-final Year
                        </Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="others" id="others" />
                        <Label htmlFor="others" className="text-sm text-gray-700">
                          Others
                        </Label>
                      </div>
                    </RadioGroup>
                  </div>

                  {/* Topic Interest Dropdown */}
                  <div className="space-y-2">
                    <Label className="text-base font-semibold text-gray-900">Select topic of interest</Label>
                    <Select value={formData.topic} onValueChange={(value) => handleInputChange('topic', value)}>
                      <SelectTrigger className="w-full">
                        <SelectValue placeholder="Select your options/choices" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="full-stack">Full Stack Development</SelectItem>
                        <SelectItem value="data-science">Data Science & Analytics</SelectItem>
                        <SelectItem value="machine-learning">Machine Learning</SelectItem>
                        <SelectItem value="competitive-programming">Competitive Programming</SelectItem>
                        <SelectItem value="system-design">System Design</SelectItem>
                        <SelectItem value="mobile-development">Mobile Development</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Form Inputs */}
                  <div className="space-y-4">
                    <div>
                      <Input
                        type="text"
                        placeholder="Enter name"
                        value={formData.name}
                        onChange={(e) => handleInputChange('name', e.target.value)}
                        className="w-full"
                      />
                    </div>
                    <div>
                      <Input
                        type="tel"
                        placeholder="Enter phone number"
                        value={formData.phone}
                        onChange={(e) => handleInputChange('phone', e.target.value)}
                        className="w-full"
                      />
                    </div>
                    <div>
                      <Input
                        type="email"
                        placeholder="Enter email"
                        value={formData.email}
                        onChange={(e) => handleInputChange('email', e.target.value)}
                        className="w-full"
                      />
                    </div>
                  </div>

                  {/* Consent Checkbox */}
                  <div className="flex items-start space-x-2">
                    <Checkbox
                      id="consent"
                      checked={formData.consent}
                      onCheckedChange={(checked) => handleInputChange('consent', checked)}
                    />
                    <Label htmlFor="consent" className="text-xs text-gray-600 leading-relaxed">
                      By providing your contact details, you agree to our Terms of Use & Privacy Policy
                    </Label>
                  </div>

                  {/* Submit Button */}
                  <Button className="w-full bg-[#FF6600] hover:bg-[#E55A00] text-white font-bold text-lg py-3">
                    Find your course
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}