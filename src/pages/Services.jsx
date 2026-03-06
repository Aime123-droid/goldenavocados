import { Link } from 'react-router-dom'
import { Sprout, GraduationCap, MapPin, MessageSquare, Heart, ArrowRight } from 'lucide-react'

const services = [
  {
    icon: Sprout,
    title: 'Avocado Cultivation & Sales',
    description: 'Premium organic avocados grown with sustainable practices. We offer fresh, hand-picked avocados directly from our plantation to your business or home.',
    features: [
      'Premium organic varieties',
      'Consistent year-round supply',
      'Quality guarantee',
      'Flexible ordering options'
    ],
    cta: 'Order Now'
  },
  {
    icon: GraduationCap,
    title: 'Agricultural Training Programs',
    description: 'Comprehensive training for aspiring farmers and agricultural professionals. Learn sustainable farming techniques from industry experts.',
    features: [
      'Hands-on field training',
      'Organic farming certification',
      'Business management skills',
      'Ongoing support & mentorship'
    ],
    cta: 'Learn More'
  },
  {
    icon: MapPin,
    title: 'Farm Tours & Educational Visits',
    description: 'Experience our avocado plantation firsthand with guided farm tours. Perfect for students, researchers, and agriculture enthusiasts.',
    features: [
      'Guided grove walks',
      'Organic method demonstrations',
      'Team meet & greet',
      'Fresh avocado sampling'
    ],
    cta: 'Book a Tour'
  },
  {
    icon: MessageSquare,
    title: 'Consultation Services',
    description: 'Expert consultation for agricultural businesses, investors, and government programs looking to develop avocado farming initiatives.',
    features: [
      'Feasibility studies',
      'Farm setup guidance',
      'Sustainability planning',
      'Market analysis'
    ],
    cta: 'Get Consultation'
  },
  {
    icon: Heart,
    title: 'Community Outreach Programs',
    description: 'Empowering local communities through education, employment, and sustainable development initiatives.',
    features: [
      'Farmer cooperatives',
      'Youth employment programs',
      'Women empowerment initiatives',
      'Environmental education'
    ],
    cta: 'Our Programs'
  },
]

function Services() {
  return (
    <div>
      {/* Page Header */}
      <section className="relative py-32 bg-green-900">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1518164147695-36c13dd568f7?w=1920&h=600&fit=crop"
            alt="Avocado Orchard"
            className="w-full h-full object-cover opacity-30"
          />
        </div>
        <div className="relative container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Services & Activities
          </h1>
          <p className="text-xl text-green-100 max-w-2xl">
            Comprehensive agricultural solutions for sustainable farming and community development
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-green-900 mb-4">
              What We Offer
            </h2>
            <p className="text-lg text-green-700 max-w-2xl mx-auto">
              From premium avocado cultivation to community education, we provide services 
              that benefit farmers, businesses, and communities alike
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {services.map((service, index) => (
              <div
                key={index}
                className="bg-green-50 rounded-2xl p-8 card-hover shadow-lg border border-green-100"
              >
                <div className="flex items-start gap-4 mb-6">
                  <div className="w-16 h-16 bg-green-600 rounded-2xl flex items-center justify-center flex-shrink-0">
                    <service.icon className="w-8 h-8 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-green-900 mb-2">{service.title}</h3>
                    <p className="text-green-700">{service.description}</p>
                  </div>
                </div>

                <ul className="space-y-2 mb-6">
                  {service.features.map((feature, i) => (
                    <li key={i} className="flex items-center gap-2 text-green-700">
                      <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                      {feature}
                    </li>
                  ))}
                </ul>

                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 text-green-600 font-semibold hover:text-green-800 transition-colors"
                >
                  {service.cta} <ArrowRight size={18} />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Training Programs Detail */}
      <section className="py-20 bg-green-50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-green-900 mb-6">
                Agricultural Training Programs
              </h2>
              <div className="space-y-4 text-green-700">
                <p>
                  Our comprehensive training programs are designed to transform aspiring farmers 
                  into successful agricultural entrepreneurs. With over 500 farmers trained 
                  annually, we have the expertise and resources to help you succeed.
                </p>
                <p>
                  Participants learn everything from soil preparation and planting techniques 
                  to harvest management and market access. Our hands-on approach ensures 
                  practical skills that can be immediately applied.
                </p>
              </div>
              <div className="mt-8 grid grid-cols-2 gap-4">
                <div className="bg-white p-4 rounded-xl shadow">
                  <div className="text-3xl font-bold text-green-600">500+</div>
                  <div className="text-green-700">Farmers Trained</div>
                </div>
                <div className="bg-white p-4 rounded-xl shadow">
                  <div className="text-3xl font-bold text-green-600">15+</div>
                  <div className="text-green-700">Years Experience</div>
                </div>
              </div>
            </div>
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1500937386664-56d1dfef3854?w=600&h=500&fit=crop"
                alt="Training Program"
                className="rounded-2xl shadow-2xl"
              />
              <div className="absolute -bottom-6 -left-6 bg-green-600 text-white p-6 rounded-2xl shadow-xl">
                <div className="text-3xl font-bold">100%</div>
                <div className="text-green-100">Practical Training</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Farm Tours */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="order-2 lg:order-1 relative">
              <img
                src="https://images.unsplash.com/photo-1603569283847-aa295f0d016a?w=600&h=500&fit=crop"
                alt="Farm Tour"
                className="rounded-2xl shadow-2xl"
              />
              <div className="absolute -bottom-6 -right-6 bg-yellow-500 text-green-900 p-6 rounded-2xl shadow-xl">
                <div className="text-3xl font-bold">4</div>
                <div className="text-green-800">Tour Options</div>
              </div>
            </div>
            <div className="order-1 lg:order-2">
              <h2 className="text-3xl md:text-4xl font-bold text-green-900 mb-6">
                Farm Tours & Educational Visits
              </h2>
              <div className="space-y-4 text-green-700">
                <p>
                  Experience the beauty and innovation of our avocado plantation through 
                  guided farm tours. Perfect for schools, universities, agricultural groups, 
                  and curious visitors.
                </p>
                <p>
                  Our tours include walking through the groves, learning about organic 
                  farming methods, meeting our team, and sampling fresh avocados. It's 
                  an educational and unforgettable experience.
                </p>
              </div>
              <ul className="mt-6 space-y-3">
                {[
                  'Walk through avocado groves',
                  'Learn organic farming methods',
                  'Meet our expert team',
                  'Sample fresh avocados'
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-green-700">
                    <span className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center">
                      <span className="w-2 h-2 bg-green-600 rounded-full"></span>
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
              <Link to="/contact" className="btn-primary inline-flex items-center gap-2 mt-8">
                Book Your Tour
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 gradient-green">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Ready to Get Started?
          </h2>
          <p className="text-xl text-green-100 mb-8 max-w-2xl mx-auto">
            Contact us today to learn more about our services and how we can help you achieve your goals
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/contact" className="bg-white text-green-700 px-8 py-3 rounded-lg font-semibold hover:bg-green-50 transition-colors">
              Contact Us
            </Link>
            <Link to="/products" className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white/10 transition-colors">
              View Products
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Services
