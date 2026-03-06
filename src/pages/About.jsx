import { Link } from 'react-router-dom'
import { Target, Eye, Leaf, Award, Users, CheckCircle, Mail, Linkedin, Trophy } from 'lucide-react'

const values = [
  {
    icon: Leaf,
    title: 'Sustainability',
    description: 'We prioritize eco-friendly practices that protect our land and community for generations to come'
  },
  {
    icon: Award,
    title: 'Quality Excellence',
    description: 'Uncompromising commitment to growing the finest organic avocados'
  },
  {
    icon: Users,
    title: 'Community First',
    description: 'Empowering local farmers and creating meaningful employment opportunities'
  },
]

const practices = [
  {
    title: 'Organic Soil Management',
    description: 'We enrich our soil with natural compost and organic matter, avoiding synthetic fertilizers entirely. Our soil health program ensures long-term productivity.',
    icon: Leaf
  },
  {
    title: 'Water Conservation',
    description: 'Using advanced irrigation systems and rainwater harvesting, we minimize water usage while maximizing crop yield and quality.',
    icon: Award
  },
  {
    title: 'Integrated Pest Management',
    description: 'We employ natural predators and organic solutions to manage pests, eliminating the need for harmful pesticides.',
    icon: Users
  },
  {
    title: 'Sustainable Harvesting',
    description: 'Our harvesting methods are designed to protect trees and ensure continuous productivity season after season.',
    icon: Target
  },
  {
    title: 'Continuous Innovation',
    description: 'We constantly research and implement new sustainable farming techniques to improve our operations.',
    icon: Eye
  },
]

const teamMembers = [
  {
    name: 'Gatoya Emmanuel',
    role: 'Chief Executive Officer & Founder',
    image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&h=500&fit=crop',
    bio: 'Visionary founder with 15+ years agricultural expertise, transformed Golden Grove into leading producer, combines innovative techniques with community engagement, YouTube content creator, commitment to food security and economic empowerment.',
    email: 'gatoya@goldengrove.farm',
    achievements: [
      '15+ years in agricultural leadership',
      'Built 10,000+ tree avocado operation',
      'Trained 500+ local farmers',
      'YouTube content creator'
    ]
  },
  {
    name: 'Cyuzuzo Aime Prince',
    role: 'Co-Assistant to the CEO & Operations Director',
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=500&fit=crop',
    bio: 'Crucial role in strategic growth and daily operations, expertise in agricultural management, business development, community relations, instrumental in scaling operations while maintaining quality, analytical approach ensures smooth operations.',
    email: 'aimeprince@goldengrove.farm',
    achievements: [
      'Strategic planning & execution',
      'Operations optimization expert',
      'Community partnership development',
      'Quality assurance leadership'
    ]
  },
  {
    name: 'Grace Uwimana',
    role: 'Agricultural Director',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=500&fit=crop',
    bio: "Master's degree in Agricultural Science, leads cultivation strategies, expertise in sustainable farming, instrumental in organic certification.",
    email: 'grace@goldengrove.farm',
    achievements: [
      'M.Sc. in Agricultural Science',
      'Organic certification leader',
      'Sustainable farming innovator',
      'Research & development'
    ]
  },
  {
    name: 'Sarah Mukamana',
    role: 'Community & Education Coordinator',
    image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&h=500&fit=crop',
    bio: 'Develops community engagement programs, manages YouTube channel and educational initiatives, shares farming knowledge with thousands worldwide.',
    email: 'sarah@goldengrove.farm',
    achievements: [
      'YouTube channel management',
      '500+ farmers trained annually',
      'Educational program development',
      'Social media engagement'
    ]
  },
]

const teamStats = [
  { value: '50+', label: 'Team Members' },
  { value: '15+', label: 'Years Experience' },
  { value: '100%', label: 'Dedication' },
  { value: '24/7', label: 'Farm Care' },
]

function About() {
  return (
    <div>
      {/* Page Header */}
      <section className="relative py-32 bg-green-900">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1500937386664-56d1dfef3854?w=1920&h=600&fit=crop"
            alt="Farm Landscape"
            className="w-full h-full object-cover opacity-30"
          />
        </div>
        <div className="relative container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">About Us</h1>
          <p className="text-xl text-green-100 max-w-2xl">
            Learn about our journey and commitment to sustainable avocado farming
          </p>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-green-900 mb-6">
                Our Story
              </h2>
              <div className="space-y-4 text-green-700">
                <p>
                  Founded over 15 years ago, Golden Grove Avocado Farm began with a simple 
                  vision: to grow premium organic avocados while making a positive impact on 
                  our community and environment.
                </p>
                <p>
                  What started as a small family operation has grown into one of the region's 
                  leading avocado producers, with over 10,000 trees and a dedicated team of 
                  50+ workers.
                </p>
                <p>
                  Our commitment to sustainability and quality has earned us recognition from 
                  agricultural organizations and made us a trusted partner for businesses and 
                  farmers alike.
                </p>
              </div>
            </div>
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1500937386664-56d1dfef3854?w=600&h=500&fit=crop"
                alt="Our Story"
                className="rounded-2xl shadow-2xl"
              />
              <div className="absolute -bottom-6 -right-6 bg-green-600 text-white p-6 rounded-2xl shadow-xl">
                <div className="text-3xl font-bold">15+</div>
                <div className="text-green-100">Years of Excellence</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-green-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-green-900 mb-4">
              Mission & Vision
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <div className="bg-white rounded-2xl p-8 shadow-lg card-hover">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4">
                <Target className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="text-2xl font-bold text-green-900 mb-4">Our Mission</h3>
              <p className="text-green-700">
                To grow premium organic avocados while promoting sustainable farming practices, 
                ensuring food security, and empowering our community through economic opportunity 
                and education.
              </p>
            </div>
            <div className="bg-white rounded-2xl p-8 shadow-lg card-hover">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4">
                <Eye className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="text-2xl font-bold text-green-900 mb-4">Our Vision</h3>
              <p className="text-green-700">
                To be a leading model of sustainable agriculture in Africa, inspiring communities 
                and businesses to embrace environmentally responsible farming practices.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-green-900 mb-4">
              Our Core Values
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <div
                key={index}
                className="bg-green-50 rounded-2xl p-8 card-hover text-center"
              >
                <div className="w-16 h-16 bg-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <value.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-green-900 mb-3">{value.title}</h3>
                <p className="text-green-700">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Farming Practices */}
      <section className="py-20 bg-green-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-green-900 mb-4">
              Our Farming Practices
            </h2>
            <p className="text-lg text-green-700 max-w-2xl mx-auto">
              Sustainable methods that protect our environment and ensure premium quality
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {practices.map((practice, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl p-8 shadow-lg card-hover"
              >
                <div className="w-14 h-14 bg-green-100 rounded-xl flex items-center justify-center mb-4">
                  <practice.icon className="w-7 h-7 text-green-600" />
                </div>
                <h3 className="text-xl font-semibold text-green-900 mb-3">{practice.title}</h3>
                <p className="text-green-700">{practice.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership Team */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-green-900 mb-4">
              Leadership Team
            </h2>
            <p className="text-lg text-green-700 max-w-2xl mx-auto">
              Meet the dedicated professionals driving our mission forward
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {teamMembers.map((member, index) => (
              <div
                key={index}
                className="bg-green-50 rounded-2xl overflow-hidden card-hover shadow-lg"
              >
                {/* Photo with gradient */}
                <div className="relative h-64 bg-gradient-to-br from-green-600 to-green-800">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover opacity-90"
                  />
                  <div className="absolute top-4 right-4 bg-yellow-500 text-green-900 px-3 py-1 rounded-full text-sm font-semibold flex items-center gap-1">
                    <Trophy size={14} /> Leader
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="text-2xl font-bold text-green-900 mb-1">{member.name}</h3>
                  <p className="text-green-600 font-medium mb-4">{member.role}</p>
                  <p className="text-green-700 mb-4">{member.bio}</p>

                  {/* Achievements */}
                  <div className="bg-green-100 rounded-xl p-4 mb-4">
                    <h4 className="font-semibold text-green-900 mb-2">Key Achievements</h4>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {member.achievements.map((achievement, i) => (
                        <li key={i} className="flex items-center gap-2 text-green-700 text-sm">
                          <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0" />
                          {achievement}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Contact */}
                  <div className="flex gap-3">
                    <a
                      href={`mailto:${member.email}`}
                      className="flex items-center gap-2 text-green-600 hover:text-green-800 transition-colors"
                    >
                      <Mail size={18} />
                      <span className="text-sm">{member.email}</span>
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Stats */}
      <section className="py-16 gradient-green">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {teamStats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl md:text-5xl font-bold text-white mb-2">{stat.value}</div>
                <div className="text-green-100 text-lg">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Join Our Team CTA */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-green-900 mb-4">
            Join Our Team
          </h2>
          <p className="text-lg text-green-700 max-w-2xl mx-auto mb-8">
            Be part of our mission to transform agriculture and empower communities
          </p>
          <Link to="/contact" className="btn-primary inline-flex items-center gap-2">
            Explore Career Opportunities
          </Link>
        </div>
      </section>
    </div>
  )
}

export default About
