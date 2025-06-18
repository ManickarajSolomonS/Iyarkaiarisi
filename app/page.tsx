import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Wheat as Grain, Leaf, Award, Users, Phone, Mail, MapPin, Clock } from "lucide-react"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-emerald-50 to-orange-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-emerald-200">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Grain className="h-8 w-8 text-emerald-600" />
            <span className="text-2xl font-bold text-emerald-800">Iyarkaiarisi</span>
          </div>
          <nav className="hidden md:flex space-x-6">
            <a href="#home" className="text-emerald-700 hover:text-emerald-900 font-medium">
              Home
            </a>
            <a href="#about" className="text-emerald-700 hover:text-emerald-900 font-medium">
              About
            </a>
            <a href="#products" className="text-emerald-700 hover:text-emerald-900 font-medium">
              Products
            </a>
            <a href="#process" className="text-emerald-700 hover:text-emerald-900 font-medium">
              Process
            </a>
            <a href="#contact" className="text-emerald-700 hover:text-emerald-900 font-medium">
              Contact
            </a>
          </nav>
          <Button className="bg-emerald-600 hover:bg-emerald-700"><a href=
          "https://api.whatsapp.com/send/?phone=917305895892&text&type=phone_number&app_absent=0" target='_blank'>Chat with us</a></Button>
        </div>
      </header>

      {/* Hero Section */}
      <section id="home" className="py-20 px-4">
        <div className="container mx-auto text-center">
          <Badge className="mb-4 bg-emerald-100 text-emerald-800 border-emerald-300">
            Traditional Rice Manufacturing Since Generations
          </Badge>
          <h1 className="text-5xl md:text-6xl font-bold text-emerald-900 mb-6">
            Pure Rice, <span className="text-emerald-600">Traditional Taste</span>
          </h1>
          <p className="text-xl text-emerald-700 mb-8 max-w-3xl mx-auto">
            Experience the authentic flavor of traditionally processed rice. We preserve age-old methods to bring you
            the finest quality rice with unmatched taste and nutrition.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-emerald-600 hover:bg-emerald-700 text-white px-8 py-3">
              <Grain className="mr-2 h-5 w-5" />
              View Products
            </Button>
            <Button size="lg" variant="outline" className="border-emerald-600 text-emerald-600 hover:bg-emerald-50 px-8 py-3">
              Learn Our Process
            </Button>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-16 px-4 bg-white">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-emerald-900 mb-4">Our Heritage</h2>
            <p className="text-lg text-emerald-700 max-w-2xl mx-auto">
              Rooted in tradition, committed to quality. Our family has been perfecting the art of rice processing for
              generations.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="border-emerald-200 hover:shadow-lg transition-shadow">
              <CardHeader className="text-center">
                <Award className="h-12 w-12 text-emerald-600 mx-auto mb-4" />
                <CardTitle className="text-emerald-900">Premium Quality</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-emerald-700 text-center">
                  Every grain is carefully selected and processed to maintain the highest standards of quality and
                  purity.
                </p>
              </CardContent>
            </Card>

            <Card className="border-emerald-200 hover:shadow-lg transition-shadow">
              <CardHeader className="text-center">
                <Leaf className="h-12 w-12 text-emerald-600 mx-auto mb-4" />
                <CardTitle className="text-emerald-900">Natural Process</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-emerald-700 text-center">
                  We use traditional, chemical-free methods that preserve the natural nutrients and authentic taste.
                </p>
              </CardContent>
            </Card>

            <Card className="border-emerald-200 hover:shadow-lg transition-shadow">
              <CardHeader className="text-center">
                <Users className="h-12 w-12 text-blue-600 mx-auto mb-4" />
                <CardTitle className="text-emerald-900">Trusted by Families</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-emerald-700 text-center">
                  Thousands of families trust us for their daily rice needs, making us a household name.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section id="products" className="py-16 px-4 bg-gradient-to-r from-emerald-50 to-orange-50">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-emerald-900 mb-4">Our Rice Varieties</h2>
            <p className="text-lg text-emerald-700 max-w-2xl mx-auto">
              From aromatic Unpolished to nutritious brown rice, we offer a wide range of premium varieties.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                name: "Unpolished Ponni Rice",
                description: "Long-grain aromatic rice with distinctive fragrance and flavor",
                features: ["Aged for 2+ years", "Extra long grain", "Premium quality"],
              },
              {
                name: "Brown Rice",
                description: "Nutritious whole grain rice with natural bran layer intact",
                features: ["High fiber", "Rich in nutrients", "Naturally processed"],
              },
              {
                name: "Jasmine Rice",
                description: "Fragrant long-grain rice with soft, sticky texture",
                features: ["Aromatic", "Perfect texture", "Traditional variety"],
              },
              {
                name: "Sona Masoori",
                description: "Medium-grain rice known for its lightweight and aromatic nature",
                features: ["Low starch", "Easy to digest", "Popular choice"],
              },
              {
                name: "Red Rice",
                description: "Nutrient-rich rice with natural red bran layer",
                features: ["High antioxidants", "Unique flavor", "Health benefits"],
              },
              {
                name: "Ponni Rice",
                description: "Short-grain rice variety popular in South Indian cuisine",
                features: ["Traditional variety", "Perfect for daily meals", "Great taste"],
              },
            ].map((product, index) => (
              <Card key={index} className="border-emerald-200 hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="w-full h-48 bg-gradient-to-br from-emerald-100 to-emerald-200 rounded-lg mb-4 flex items-center justify-center">
                    <Grain className="h-16 w-16 text-emerald-600" />
                  </div>
                  <CardTitle className="text-emerald-900">{product.name}</CardTitle>
                  <CardDescription className="text-emerald-700">{product.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {product.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center text-sm text-emerald-700">
                        <div className="w-2 h-2 bg-emerald-600 rounded-full mr-2"></div>
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <Button className="w-full mt-4 bg-emerald-600 hover:bg-emerald-700">Get Quote</Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section id="process" className="py-16 px-4 bg-white">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-emerald-900 mb-4">Our Traditional Process</h2>
            <p className="text-lg text-emerald-700 max-w-2xl mx-auto">
              Every step in our process is carefully executed to preserve the natural goodness and authentic taste.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                step: "1",
                title: "Selection",
                description: "Carefully selecting the finest paddy from trusted farmers",
              },
              {
                step: "2",
                title: "Cleaning",
                description: "Traditional cleaning methods to remove impurities naturally",
              },
              {
                step: "3",
                title: "Processing",
                description: "Time-tested processing techniques passed down through generations",
              },
              {
                step: "4",
                title: "Packaging",
                description: "Hygienic packaging to preserve freshness and quality",
              },
            ].map((process, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-emerald-600 text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                  {process.step}
                </div>
                <h3 className="text-xl font-semibold text-emerald-900 mb-2">{process.title}</h3>
                <p className="text-emerald-700">{process.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-16 px-4 bg-gradient-to-r from-emerald-50 to-orange-50">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-emerald-900 mb-4">Get In Touch</h2>
            <p className="text-lg text-emerald-700 max-w-2xl mx-auto">
              Ready to experience the finest traditional rice? Contact us for bulk orders and wholesale inquiries.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h3 className="text-2xl font-semibold text-emerald-900 mb-6">Contact Information</h3>
              <div className="space-y-4">
                <div className="flex items-center">
                  <Phone className="h-5 w-5 text-emerald-600 mr-3" />
                  <span className="text-emerald-700">+91 7305895892</span>
                </div>
                <div className="flex items-center">
                  <Mail className="h-5 w-5 text-emerald-600 mr-3" />
                  <span className="text-emerald-700">iyarkaiarisi@gmail.com</span>
                </div>
                <div className="flex items-center">
                  <MapPin className="h-5 w-5 text-emerald-600 mr-3" />
                  <span className="text-emerald-700">Tirunelveli, Tamil Nadu, India</span>
                </div>
                <div className="flex items-center">
                  <Clock className="h-5 w-5 text-emerald-600 mr-3" />
                  <span className="text-emerald-700">Mon - SUN
                  : 9:00 AM - 8:00 PM</span>
                </div>
              </div>
            </div>

            <Card className="border-emerald-200">
              <CardHeader>
                <CardTitle className="text-emerald-900">Send us a Message</CardTitle>
                <CardDescription className="text-emerald-700">We'll get back to you within 24 hours</CardDescription>
              </CardHeader>
              <CardContent>
                <form className="space-y-4" action="https://formsubmit.co/iyarkaiarisi@gmail.com" method="POST">
                  <div>
                    <label className="block text-sm font-medium text-emerald-700 mb-1">Name</label>
                    <input
                      type="text"
                      className="w-full px-3 py-2 border border-emerald-300 rounded-md focus:outline-none focus:ring-2 focus:ring-emerald-500"
                      placeholder="Your full name"
                      name="name"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-emerald-700 mb-1">Email</label>
                    <input
                      type="email"
                      className="w-full px-3 py-2 border border-emerald-300 rounded-md focus:outline-none focus:ring-2 focus:ring-emerald-500"
                      placeholder="your@email.com"
                      name="email"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-emerald-700 mb-1">Message</label>
                    <textarea
                      rows={4}
                      className="w-full px-3 py-2 border border-emerald-300 rounded-md focus:outline-none focus:ring-2 focus:ring-emerald-500"
                      placeholder="Tell us about your requirements..."
                      name="message"
                    ></textarea>
                  </div>
                  <Button className="w-full bg-emerald-600 hover:bg-emerald-700">Send Message</Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-emerald-900 text-emerald-100 py-8 px-4">
        <div className="container mx-auto text-center">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <Grain className="h-6 w-6" />
            <span className="text-xl font-bold">Iyarkaiarisi</span>
          </div>
          <p className="mb-4">Traditional Rice Manufacturing - Preserving Heritage, Delivering Quality</p>
          <p className="text-sm text-emerald-300">
            © 2025 Iyarkaiarisi. All rights reserved. | Traditional methods, modern standards.
          </p>
        </div>
      </footer>
    </div>
  )
}
