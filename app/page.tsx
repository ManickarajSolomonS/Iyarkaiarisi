import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Wheat as Grain, Leaf, Award, Users, Phone, Mail, MapPin, Clock, ChevronRight, Star, Sparkles } from "lucide-react"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 via-amber-50 to-slate-50">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/60 shadow-md border-b border-amber-100">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <img src="newlogo.png" width="80" height="80" alt="Iyarkai Arisi Logo" className="rounded-lg shadow-sm" />
            <div>
              <span className="text-xl font-bold bg-gradient-to-r from-amber-700 to-orange-600 bg-clip-text text-transparent">IYARKAI ARISI</span>
              <p className="text-xs text-amber-600 font-medium">Traditional Rice Manufacturing</p>
            </div>
          </div>
          <nav className="hidden md:flex space-x-1">
            {["Home", "About", "Products", "Process", "Contact"].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="px-4 py-2 rounded-lg text-amber-700 hover:bg-amber-100 hover:text-amber-900 font-medium transition-all duration-200"
              >
                {item}
              </a>
            ))}
          </nav>
          <a href="https://api.whatsapp.com/send/?phone=917598146980&text=Hi&type=phone_number&app_absent=0" target="_blank" rel="noopener noreferrer">
            <Button className="bg-gradient-to-r from-amber-600 to-orange-500 hover:from-amber-700 hover:to-orange-600 text-white shadow-lg hover:shadow-xl transition-all duration-200 gap-2">
              <Sparkles className="h-4 w-4" />
              Chat Now
            </Button>
          </a>
        </div>
      </header>

      {/* Hero Section */}
      <section id="home" className="relative py-24 px-4 overflow-hidden">
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-amber-200 to-transparent rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-tr from-orange-200 to-transparent rounded-full blur-3xl"></div>
        </div>
        <div className="container mx-auto text-center relative z-10">
          <Badge className="mb-4 bg-gradient-to-r from-amber-100 to-orange-100 text-amber-800 border-amber-300 px-4 py-1.5 text-sm font-semibold">
            <Star className="h-4 w-4 mr-2 fill-current" />
            Trusted Since Generations
          </Badge>
          <h1 className="text-6xl md:text-7xl font-bold mb-6 leading-tight">
            <span className="bg-gradient-to-r from-amber-900 via-orange-700 to-amber-900 bg-clip-text text-transparent">Pure Rice,</span>
            <br />
            <span className="bg-gradient-to-r from-orange-500 to-amber-600 bg-clip-text text-transparent">Timeless Taste</span>
          </h1>
          <p className="text-xl md:text-2xl text-amber-800 mb-10 max-w-3xl mx-auto leading-relaxed font-light">
            Experience centuries of heritage in every grain. We preserve age-old methods to bring you the finest quality rice with unmatched taste and nutrition.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-gradient-to-r from-amber-600 to-orange-500 hover:from-amber-700 hover:to-orange-600 text-white px-8 py-6 text-lg shadow-lg hover:shadow-xl transition-all duration-200 gap-2">
              <Grain className="h-5 w-5" />
              View Products
            </Button>
            <Button size="lg" variant="outline" className="border-2 border-amber-400 text-amber-700 hover:bg-amber-50 px-8 py-6 text-lg font-semibold transition-all duration-200 gap-2">
              Learn Our Process
              <ChevronRight className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-4 bg-white/50 backdrop-blur">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold mb-4 bg-gradient-to-r from-amber-900 to-orange-700 bg-clip-text text-transparent">Our Heritage</h2>
            <p className="text-lg text-amber-700 max-w-2xl mx-auto leading-relaxed">
              Rooted in tradition, committed to excellence. Our family has been perfecting the art of rice processing for generations, maintaining the highest standards.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: Award, title: "Premium Quality", description: "Every grain is carefully selected and processed to maintain the highest standards of quality and purity." },
              { icon: Leaf, title: "Natural Process", description: "We use traditional, chemical-free methods that preserve natural nutrients and authentic taste." },
              { icon: Users, title: "Trusted by Families", description: "Thousands of families trust us for their daily rice needs, making us a household name." },
            ].map((item, idx) => {
              const Icon = item.icon;
              return (
                <Card key={idx} className="border-amber-200/50 hover:shadow-xl hover:border-amber-300 transition-all duration-300 bg-gradient-to-br from-amber-50 to-white">
                  <CardHeader className="text-center">
                    <div className="w-16 h-16 bg-gradient-to-br from-amber-100 to-orange-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                      <Icon className="h-8 w-8 text-amber-600" />
                    </div>
                    <CardTitle className="text-amber-900 text-xl">{item.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-amber-700 text-center leading-relaxed">{item.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section id="products" className="py-20 px-4 bg-gradient-to-br from-amber-50 via-transparent to-orange-50">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold mb-4 bg-gradient-to-r from-amber-900 to-orange-700 bg-clip-text text-transparent">Our Rice Varieties</h2>
            <p className="text-lg text-amber-700 max-w-2xl mx-auto leading-relaxed">
              From aromatic varieties to nutritious options, we offer premium rice perfect for every meal and preference.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { name: "Unpolished Ponni Rice", description: "Naturally Crafted, Nutritionally Rich", features: ["Aged 2+ years", "Premium quality", "Traditional"], img: "unpolishedrice.png" },
              { name: "Brown Rice", description: "Whole grain with natural bran layer", features: ["High fiber", "Rich nutrients", "Naturally processed"], img: "brownrice.png" },
              { name: "Red Rice", description: "Nutrient-rich with red bran layer", features: ["High antioxidants", "Unique flavor", "Health benefits"], img: "brownrice.png" },
              { name: "Ponni Rice", description: "Popular South Indian short-grain variety", features: ["Traditional variety", "Perfect daily meals", "Great taste"], img: "ponnirice.png" },
            ].map((product, index) => (
              <div key={index} className="group">
                <Card className="border-amber-200/50 hover:shadow-2xl hover:border-amber-400 transition-all duration-300 bg-white h-full overflow-hidden">
                  <CardHeader className="p-4">
                    <div className="relative w-full h-40 bg-gradient-to-br from-amber-100 to-orange-100 rounded-lg mb-4 flex items-center justify-center overflow-hidden">
                      <img src={product.img} alt={product.name} className="h-full object-cover group-hover:scale-110 transition-transform duration-300" />
                    </div>
                    <CardTitle className="text-amber-900 text-lg">{product.name}</CardTitle>
                    <CardDescription className="text-amber-700 text-sm">{product.description}</CardDescription>
                  </CardHeader>
                  <CardContent className="p-4 pt-0">
                    <ul className="space-y-2">
                      {product.features.map((feature, idx) => (
                        <li key={idx} className="flex items-center text-sm text-amber-700">
                          <Star className="h-3 w-3 fill-amber-600 text-amber-600 mr-2" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section id="process" className="py-20 px-4 bg-gradient-to-r from-white via-amber-50/50 to-white">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold mb-4 bg-gradient-to-r from-amber-900 to-orange-700 bg-clip-text text-transparent">Traditional Process</h2>
            <p className="text-lg text-amber-700 max-w-2xl mx-auto leading-relaxed">
              Every step is carefully executed to preserve natural goodness and authentic taste
            </p>
          </div>

          <div className="relative">
            <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-1 bg-gradient-to-r from-amber-200 via-orange-300 to-amber-200 -translate-y-1/2"></div>
            <div className="grid lg:grid-cols-4 gap-8 relative">
              {[
                { step: "1", title: "Selection", description: "Carefully selecting the finest paddy from trusted farmers" },
                { step: "2", title: "Cleaning", description: "Traditional cleaning methods to remove impurities naturally" },
                { step: "3", title: "Processing", description: "Time-tested techniques passed down through generations" },
                { step: "4", title: "Packaging", description: "Hygienic packaging to preserve freshness and quality" },
              ].map((process, index) => (
                <div key={index} className="text-center">
                  <div className="relative mb-6">
                    <div className="w-20 h-20 bg-gradient-to-br from-amber-600 to-orange-500 text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto shadow-lg hover:shadow-xl hover:scale-110 transition-all duration-300 relative z-10">
                      {process.step}
                    </div>
                  </div>
                  <h3 className="text-2xl font-bold text-amber-900 mb-2">{process.title}</h3>
                  <p className="text-amber-700 leading-relaxed">{process.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-4 bg-gradient-to-br from-amber-50 to-orange-50">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold mb-4 bg-gradient-to-r from-amber-900 to-orange-700 bg-clip-text text-transparent">Get In Touch</h2>
            <p className="text-lg text-amber-700 max-w-2xl mx-auto leading-relaxed">
              Ready to experience the finest traditional rice? We&apos;re here to help with any inquiries.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-3xl font-bold text-amber-900 mb-8">Contact Information</h3>
              <div className="space-y-6">
                {[
                  { icon: Phone, label: "+91 7598146980" },
                  { icon: Mail, label: "iyarkaiarisi@gmail.com" },
                  { icon: MapPin, label: "Tirunelveli, Tamil Nadu, India" },
                  { icon: Clock, label: "Mon-Sun: 9:00 AM - 8:00 PM" },
                ].map((item, idx) => {
                  const Icon = item.icon;
                  return (
                    <div key={idx} className="flex items-start gap-4 p-4 rounded-lg bg-white/50 hover:bg-white transition-colors duration-200">
                      <div className="w-12 h-12 bg-gradient-to-br from-amber-100 to-orange-100 rounded-lg flex items-center justify-center flex-shrink-0">
                        <Icon className="h-6 w-6 text-amber-600" />
                      </div>
                      <span className="text-amber-800 font-medium pt-1">{item.label}</span>
                    </div>
                  );
                })}
              </div>
            </div>

            <Card className="border-amber-200/50 shadow-xl bg-white">
              <CardHeader>
                <CardTitle className="text-amber-900 text-2xl">Send us a Message</CardTitle>
                <CardDescription className="text-amber-700">We&apos;ll respond within 24 hours</CardDescription>
              </CardHeader>
              <CardContent>
                <form className="space-y-5" action="https://formsubmit.co/iyarkaiarisi@gmail.com" method="POST">
                  <div>
                    <label className="block text-sm font-semibold text-amber-900 mb-2">Full Name</label>
                    <input
                      type="text"
                      className="w-full px-4 py-3 border border-amber-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all duration-200 bg-amber-50/50"
                      placeholder="Your full name"
                      name="name"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-amber-900 mb-2">Email Address</label>
                    <input
                      type="email"
                      className="w-full px-4 py-3 border border-amber-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all duration-200 bg-amber-50/50"
                      placeholder="your@email.com"
                      name="email"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-amber-900 mb-2">Message</label>
                    <textarea
                      rows={4}
                      className="w-full px-4 py-3 border border-amber-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all duration-200 bg-amber-50/50 resize-none"
                      placeholder="Tell us about your needs..."
                      name="message"
                      required
                    ></textarea>
                  </div>
                  <Button className="w-full bg-gradient-to-r from-amber-600 to-orange-500 hover:from-amber-700 hover:to-orange-600 text-white py-3 font-semibold shadow-lg hover:shadow-xl transition-all duration-200">
                    Send Message
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gradient-to-r from-amber-900 via-orange-800 to-amber-900 text-amber-50 py-12 px-4">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div className="flex items-center gap-4">
              <img src="newlogo.png" width="80" height="80" alt="Logo" className="rounded-lg shadow-lg" />
              <div>
                <h3 className="text-xl font-bold">IYARKAI ARISI</h3>
                <p className="text-amber-200 text-sm">Traditional Rice Manufacturing</p>
              </div>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Quick Links</h4>
              <div className="space-y-2 text-amber-100">
                <a href="#about" className="hover:text-white transition-colors">About</a><br/>
                <a href="#products" className="hover:text-white transition-colors">Products</a><br/>
                <a href="#contact" className="hover:text-white transition-colors">Contact</a>
              </div>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Contact</h4>
              <p className="text-amber-100">+91 7598146980</p>
              <p className="text-amber-100">iyarkaiarisi@gmail.com</p>
            </div>
          </div>
          <div className="border-t border-amber-700 pt-8 text-center text-amber-200">
            <p className="mb-2">Traditional Rice Manufacturing - Preserving Heritage, Delivering Quality</p>
            <p className="text-sm">© 2025 Iyarkaiarisi. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
