import { Link } from 'react-router-dom'
import { ShoppingCart, Leaf, Award, Truck, CheckCircle, Star } from 'lucide-react'

const products = [
  {
    id: 1,
    name: 'Premium Organic Avocados',
    description: 'Hand-picked, premium quality organic avocados perfect for restaurants, hotels, and households.',
    price: '4,990 RWF',
    unit: 'per kg',
    image: 'https://images.unsplash.com/photo-1523049673857-eb18f1d7b578?w=600&h=400&fit=crop',
    features: [
      'Certified organic',
      'Perfect ripeness',
      'Premium grade A',
      'Fresh harvest'
    ],
    popular: true
  },
  {
    id: 2,
    name: 'Bulk Orders for Restaurants',
    description: 'Economical bulk orders designed for restaurants, cafes, and food service businesses.',
    price: '3,990 RWF',
    unit: 'per kg (min 50kg)',
    image: 'https://images.unsplash.com/photo-1601039641847-7857b994d704?w=600&h=400&fit=crop',
    features: [
      'Volume discounts',
      'Consistent supply',
      'Custom ripening',
      'Priority delivery'
    ],
    popular: false
  },
  {
    id: 3,
    name: 'Farm-Fresh Selection',
    description: 'Direct from our farm to your table. Experience the freshest avocados possible.',
    price: '5,990 RWF',
    unit: 'per box (5kg)',
    image: 'https://images.unsplash.com/photo-1615485500704-8e990f9900f7?w=600&h=400&fit=crop',
    features: [
      'Farm direct',
      'Same day shipping',
      'Best freshness',
      'Eco-friendly packaging'
    ],
    popular: false
  },
]

const qualityInfo = [
  {
    icon: Leaf,
    title: 'Organic Certification',
    description: 'All our products are certified organic by recognized agricultural authorities'
  },
  {
    icon: Award,
    title: 'Quality Guarantee',
    description: 'We guarantee the quality and freshness of every avocado we sell'
  },
  {
    icon: Truck,
    title: 'Fast Delivery',
    description: 'Quick and reliable delivery to ensure maximum freshness'
  },
]

const testimonials = [
  {
    name: 'Restaurant Owner',
    rating: 5,
    text: 'The quality of Golden Grove avocados is unmatched. Our customers consistently praise the taste and freshness.'
  },
  {
    name: 'Retail Partner',
    rating: 5,
    text: "We've been sourcing from Golden Grove for years. Their consistency and reliability make them our top choice."
  },
  {
    name: 'Export Client',
    rating: 5,
    text: 'Excellent packaging and freshness. Our international clients are always satisfied with the quality.'
  },
]

function Products() {
  return (
    <div>
      {/* Page Header */}
      <section className="relative py-32 bg-green-900">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1523049673857-eb18f1d7b578?w=1920&h=600&fit=crop"
            alt="Premium Avocados"
            className="w-full h-full object-cover opacity-30"
          />
        </div>
        <div className="relative container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Our Products
          </h1>
          <p className="text-xl text-green-100 max-w-2xl">
            Premium organic avocados grown with sustainable farming practices
          </p>
        </div>
      </section>

      {/* Product Showcase */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-green-900 mb-4">
              Featured Products
            </h2>
            <p className="text-lg text-green-700 max-w-2xl mx-auto">
              Choose from our range of premium organic avocados, perfect for any need
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map((product) => (
              <div
                key={product.id}
                className={`bg-green-50 rounded-2xl overflow-hidden card-hover shadow-lg ${
                  product.popular ? 'ring-2 ring-green-600' : ''
                }`}
              >
                {/* Popular Badge */}
                {product.popular && (
                  <div className="bg-green-600 text-white text-center py-2 font-semibold">
                    Most Popular
                  </div>
                )}

                {/* Image */}
                <div className="relative h-56">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="text-xl font-bold text-green-900 mb-2">{product.name}</h3>
                  <p className="text-green-700 mb-4">{product.description}</p>

                  {/* Price */}
                  <div className="mb-4">
                    <span className="text-3xl font-bold text-green-600">{product.price}</span>
                    <span className="text-green-600 ml-1">{product.unit}</span>
                  </div>

                  {/* Features */}
                  <ul className="space-y-2 mb-6">
                    {product.features.map((feature, i) => (
                      <li key={i} className="flex items-center gap-2 text-green-700 text-sm">
                        <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>

                  {/* Order Button */}
                  <button className="w-full btn-primary inline-flex items-center justify-center gap-2">
                    <ShoppingCart size={18} />
                    Order Now
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quality Information */}
      <section className="py-20 bg-green-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-green-900 mb-4">
              Our Quality Promise
            </h2>
            <p className="text-lg text-green-700 max-w-2xl mx-auto">
              Every avocado we produce meets the highest standards of quality and sustainability
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {qualityInfo.map((info, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl p-8 shadow-lg card-hover text-center"
              >
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <info.icon className="w-8 h-8 text-green-600" />
                </div>
                <h3 className="text-xl font-semibold text-green-900 mb-3">{info.title}</h3>
                <p className="text-green-700">{info.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-green-900 mb-4">
              What Our Customers Say
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="bg-green-50 rounded-2xl p-8 card-hover">
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-green-700 mb-4 italic">"{testimonial.text}"</p>
                <p className="font-semibold text-green-900">- {testimonial.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 gradient-green">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Ready to Order?
          </h2>
          <p className="text-xl text-green-100 mb-8 max-w-2xl mx-auto">
            Contact us today to place your order or learn more about our products
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/contact" className="bg-white text-green-700 px-8 py-3 rounded-lg font-semibold hover:bg-green-50 transition-colors">
              Contact for Orders
            </Link>
            <Link to="/services" className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white/10 transition-colors">
              Learn About Services
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Products
