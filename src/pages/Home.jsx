import { Link } from 'react-router-dom'
import { ArrowRight, Leaf, Award, Users, TreePine, MapPin, Star, CheckCircle } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'

const features = [
  {
    icon: Award,
    title: 'Proven Track Record',
    description: '15+ years of experience delivering consistent, premium quality avocados'
  },
  {
    icon: Leaf,
    title: 'Certified Organic',
    description: 'No harmful pesticides or synthetic chemicals - 100% organic farming'
  },
  {
    icon: Star,
    title: 'Award-Winning Quality',
    description: 'Recognized by leading agricultural organizations for excellence'
  },
  {
    icon: Users,
    title: 'Community-Driven',
    description: '50+ local workers and comprehensive training programs'
  },
  {
    icon: TreePine,
    title: 'Environmental Stewards',
    description: 'Carbon-neutral operations with rainwater harvesting and solar power'
  },
  {
    icon: MapPin,
    title: 'Ideal Location',
    description: "Shyara's optimal climate zone for premium avocado cultivation"
  },
]

const stats = [
  { value: '10,000+', label: 'Avocado Trees' },
  { value: '50+', label: 'Skilled Workers' },
  { value: '15+', label: 'Years Experience' },
  { value: '500+', label: 'Trained Farmers' },
]

const testimonials = [
  {
    name: 'Marie Uwase',
    role: 'Retail Distribution Manager',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&h=150&fit=crop',
    rating: 5,
    text: 'Golden Grove provides the finest organic avocados we have ever sourced. Their consistent quality and reliable delivery have made them our preferred supplier.'
  },
  {
    name: 'Patrick Mugisha',
    role: 'Local Farmer',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop',
    rating: 5,
    text: 'The training programs at Golden Grove transformed my farming practices. I have doubled my yield and now grow premium avocados for export.'
  },
  {
    name: 'David Kamau',
    role: 'Restaurant Chain Owner',
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop',
    rating: 5,
    text: 'Our customers rave about the avocados from Golden Grove. The difference in taste and quality is remarkable. A truly exceptional supplier.'
  },
]

const missionCards = [
  {
    title: 'Sustainability',
    description: 'Committed to eco-friendly practices that protect our land for future generations',
    icon: Leaf
  },
  {
    title: 'Quality',
    description: 'Premium organic avocados grown with care and harvested at peak freshness',
    icon: Award
  },
  {
    title: 'Community',
    description: 'Empowering local farmers and creating meaningful employment opportunities',
    icon: Users
  },
]

function Home() {
  return (
    <div>
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center">
        {/* Background Image */}
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1603569283847-aa295f0d016a?w=1920&h=1080&fit=crop"
            alt="Avocado Farm"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-green-900/80 to-green-900/40"></div>
        </div>

        {/* Hero Content */}
        <div className="relative container mx-auto px-4 py-32">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
              Golden Grove
              <span className="block text-green-400">Avocado Farm</span>
            </h1>
            <p className="text-xl text-green-100 mb-8 leading-relaxed">
              Cultivating premium organic avocados through sustainable farming practices 
              while empowering our community and protecting the environment.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/products" className="btn-primary inline-flex items-center gap-2">
                Our Products <ArrowRight size={20} />
              </Link>
              <Link to="/contact" className="btn-secondary inline-flex items-center gap-2">
                Book a Farm Tour
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Mission Overview */}
      <section className="py-16 bg-green-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-green-900 mb-4">
              Our Mission
            </h2>
            <p className="text-lg text-green-700 max-w-2xl mx-auto">
              At Golden Grove, we believe in growing more than just avocados – we're 
              cultivating a sustainable future for our community and environment.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {missionCards.map((card, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl p-8 shadow-lg card-hover text-center"
              >
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <card.icon className="w-8 h-8 text-green-600" />
                </div>
                <h3 className="text-xl font-semibold text-green-900 mb-3">{card.title}</h3>
                <p className="text-green-700">{card.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-green-900 mb-4">
              Why Golden Grove Stands Out
            </h2>
            <p className="text-lg text-green-700 max-w-2xl mx-auto">
              Our commitment to excellence sets us apart in the avocado industry
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="bg-green-50 rounded-2xl p-8 card-hover border border-green-100"
              >
                <div className="w-14 h-14 bg-green-600 rounded-xl flex items-center justify-center mb-4">
                  <feature.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-green-900 mb-3">{feature.title}</h3>
                <p className="text-green-700">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Statistics Section */}
      <section className="py-16 gradient-green">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl md:text-5xl font-bold text-white mb-2">{stat.value}</div>
                <div className="text-green-100 text-lg">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Location Section */}
      <section className="py-20 bg-green-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-green-900 mb-4">
              Visit Our Farm in Shyara
            </h2>
            <p className="text-lg text-green-700 max-w-2xl mx-auto">
              Experience the beauty of our avocado plantation firsthand
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
            {/* Map */}
            <div className="rounded-2xl overflow-hidden shadow-lg h-[400px]">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15953.5!2d29.9971115!3d-2.2737026!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x19c35a9b69fb31fb%3A0x88db09192980f7e5!2sShyara!5s!4m6!3m5!1s0x19c35a9b69fb31fb%3A0x88db09192980f7e5!8m2!3d-2.2733597!4d30.0072613!16s%2Fg%2F11bwlndy8x!5m2!1e2!4v1"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Farm Location"
              ></iframe>
            </div>

            {/* Location Info */}
            <div className="space-y-6">
              <div className="bg-white rounded-2xl p-8 shadow-lg">
                <div className="flex items-start gap-4 mb-4">
                  <MapPin className="w-8 h-8 text-green-600 mt-1" />
                  <div>
                    <h3 className="text-xl font-semibold text-green-900 mb-2">
                      Golden Grove Avocado Farm
                    </h3>
                    <p className="text-green-700">
                      Shyara, Agricultural Development Zone<br />
                      Prime Avocado Growing Region
                    </p>
                  </div>
                </div>
                <a
                  href="https://www.google.com/maps/place/Shyara/@-2.2737026,29.9971115,15z/data=!4m6!3m5!1s0x19c35a9b69fb31fb:0x88db09192980f7e5!8m2!3d-2.2733597!4d30.0072613!16s%2Fg%2F11bwlndy8x?entry=ttu&g_ep=EgoyMDI2MDIyMi4wIKXMDSoASAFQAw%3D%3D"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary inline-flex items-center gap-2 w-full justify-center"
                >
                  Get Directions
                </a>
              </div>

              <div className="bg-white rounded-2xl p-8 shadow-lg">
                <h3 className="text-xl font-semibold text-green-900 mb-4">
                  Farm Tour Experience
                </h3>
                <ul className="space-y-3 mb-6">
                  {[
                    'Walk through our avocado groves',
                    'Learn organic farming methods',
                    'Meet our dedicated team',
                    'Sample fresh avocados'
                  ].map((item, i) => (
                    <li key={i} className="flex items-center gap-3 text-green-700">
                      <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
                <Link to="/contact" className="btn-secondary inline-flex items-center gap-2 w-full justify-center">
                  Book a Farm Tour
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-green-900 mb-4">
              What Our Partners Say
            </h2>
            <p className="text-lg text-green-700 max-w-2xl mx-auto">
              Trusted by businesses and farmers across the region
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="bg-green-50 rounded-2xl p-8 card-hover"
              >
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-green-700 mb-6 italic">"{testimonial.text}"</p>
                <div className="flex items-center gap-4">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <div>
                    <h4 className="font-semibold text-green-900">{testimonial.name}</h4>
                    <p className="text-sm text-green-600">{testimonial.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 gradient-green">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Ready to Experience Premium Avocados?
          </h2>
          <p className="text-xl text-green-100 mb-8 max-w-2xl mx-auto">
            Contact us today to learn more about our products and farm tours
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/products" className="bg-white text-green-700 px-8 py-3 rounded-lg font-semibold hover:bg-green-50 transition-colors">
              View Products
            </Link>
            <Link to="/contact" className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white/10 transition-colors">
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home
