import { createContext, useContext, useState, useEffect } from 'react'

const translations = {
  en: {
    // Navigation
    home: 'Home',
    about: 'About Us',
    services: 'Services',
    gallery: 'Gallery',
    products: 'Products',
    contact: 'Contact',
    
    // Header
    goldenGrove: 'Golden Grove',
    avocadoFarm: 'Avocado Farm',
    
    // Hero Section
    heroTitle: 'Golden Grove',
    heroTitleAccent: 'Avocado Farm',
    heroSubtitle: 'Cultivating premium organic avocados through sustainable farming practices while empowering our community and protecting the environment.',
    heroCTA1: 'Our Products',
    heroCTA2: 'Book a Farm Tour',
    
    // Mission
    missionTitle: 'Our Mission',
    missionSubtitle: 'At Golden Grove, we believe in growing more than just avocados – we are cultivating a sustainable future for our community and environment.',
    sustainability: 'Sustainability',
    sustainabilityDesc: 'Committed to eco-friendly practices that protect our land for future generations',
    quality: 'Quality',
    qualityDesc: 'Premium organic avocados grown with care and harvested at peak freshness',
    community: 'Community',
    communityDesc: 'Empowering local farmers and creating meaningful employment opportunities',
    
    // Features
    featuresTitle: 'Why Golden Grove Stands Out',
    featuresSubtitle: 'Our commitment to excellence sets us apart in the avocado industry',
    provenTrack: 'Proven Track Record',
    provenTrackDesc: '15+ years of experience delivering consistent, premium quality avocados',
    certifiedOrganic: 'Certified Organic',
    certifiedOrganicDesc: 'No harmful pesticides or synthetic chemicals - 100% organic farming',
    awardWinning: 'Award-Winning Quality',
    awardWinningDesc: 'Recognized by leading agricultural organizations for excellence',
    communityDriven: 'Community-Driven',
    communityDrivenDesc: '50+ local workers and comprehensive training programs',
    environmental: 'Environmental Stewards',
    environmentalDesc: 'Carbon-neutral operations with rainwater harvesting and solar power',
    idealLocation: 'Ideal Location',
    idealLocationDesc: "Shyara's optimal climate zone for premium avocado cultivation",
    
    // Statistics
    trees: 'Avocado Trees',
    workers: 'Skilled Workers',
    years: 'Years Experience',
    farmers: 'Trained Farmers',
    
    // Location
    locationTitle: 'Visit Our Farm in Shyara',
    locationSubtitle: 'Experience the beauty of our avocado plantation firsthand',
    getDirections: 'Get Directions',
    farmTours: 'Farm Tour Experience',
    tourBenefits: ['Walk through our avocado groves', 'Learn organic farming methods', 'Meet our dedicated team', 'Sample fresh avocados'],
    bookTour: 'Book a Farm Tour',
    
    // Testimonials
    testimonialsTitle: 'What Our Partners Say',
    testimonialsSubtitle: 'Trusted by businesses and farmers across the region',
    
    // CTA
    ctaTitle: 'Ready to Experience Premium Avocados?',
    ctaSubtitle: 'Contact us today to learn more about our products and farm tours',
    viewProducts: 'View Products',
    contactUs: 'Contact Us',
    
    // About Page
    ourStory: 'Our Story',
    storyText1: 'Founded over 15 years ago, Golden Grove Avocado Farm began with a simple vision: to grow premium organic avocados while making a positive impact on our community and environment.',
    storyText2: 'What started as a small family operation has grown into one of the region\'s leading avocado producers, with over 10,000 trees and a dedicated team of 50+ workers.',
    storyText3: 'Our commitment to sustainability and quality has earned us recognition from agricultural organizations and made us a trusted partner for businesses and farmers alike.',
    yearsOfExcellence: 'Years of Excellence',
    
    missionVision: 'Mission & Vision',
    ourMission: 'Our Mission',
    missionText: 'To grow premium organic avocados while promoting sustainable farming practices, ensuring food security, and empowering our community through economic opportunity and education.',
    ourVision: 'Our Vision',
    visionText: 'To be a leading model of sustainable agriculture in Africa, inspiring communities and businesses to embrace environmentally responsible farming practices.',
    
    coreValues: 'Our Core Values',
    valuesSubtitle: 'Sustainable methods that protect our environment and ensure premium quality',
    
    farmingPractices: 'Our Farming Practices',
    farmingSubtitle: 'Sustainable methods that protect our environment and ensure premium quality',
    organicSoil: 'Organic Soil Management',
    organicSoilDesc: 'We enrich our soil with natural compost and organic matter, avoiding synthetic fertilizers entirely. Our soil health program ensures long-term productivity.',
    waterConservation: 'Water Conservation',
    waterConservationDesc: 'Using advanced irrigation systems and rainwater harvesting, we minimize water usage while maximizing crop yield and quality.',
    pestManagement: 'Integrated Pest Management',
    pestManagementDesc: 'We employ natural predators and organic solutions to manage pests, eliminating the need for harmful pesticides.',
    sustainableHarvest: 'Sustainable Harvesting',
    sustainableHarvestDesc: 'Our harvesting methods are designed to protect trees and ensure continuous productivity season after season.',
    continuousInnovation: 'Continuous Innovation',
    continuousInnovationDesc: 'We constantly research and implement new sustainable farming techniques to improve our operations.',
    
    // Team
    leadershipTeam: 'Leadership Team',
    teamSubtitle: 'Meet the dedicated professionals driving our mission forward',
    keyAchievements: 'Key Achievements',
    teamMembers: 'Team Members',
    dedication: 'Dedication',
    farmCare: 'Farm Care',
    joinOurTeam: 'Join Our Team',
    joinTeamSubtitle: 'Be part of our mission to transform agriculture and empower communities',
    exploreCareers: 'Explore Career Opportunities',
    
    // Services Page
    servicesHero: 'Services & Activities',
    servicesHeroSubtitle: 'Comprehensive agricultural solutions for sustainable farming and community development',
    whatWeOffer: 'What We Offer',
    servicesSubtitle: 'From premium avocado cultivation to community education, we provide services that benefit farmers, businesses, and communities alike',
    cultivation: 'Avocado Cultivation & Sales',
    cultivationDesc: 'Premium organic avocados grown with sustainable practices. We offer fresh, hand-picked avocados directly from our plantation to your business or home.',
    cultivationFeatures: ['Premium organic varieties', 'Consistent year-round supply', 'Quality guarantee', 'Flexible ordering options'],
    orderNow: 'Order Now',
    training: 'Agricultural Training Programs',
    trainingDesc: 'Comprehensive training for aspiring farmers and agricultural professionals. Learn sustainable farming techniques from industry experts.',
    trainingFeatures: ['Hands-on field training', 'Organic farming certification', 'Business management skills', 'Ongoing support & mentorship'],
    learnMore: 'Learn More',
    farmToursService: 'Farm Tours & Educational Visits',
    farmToursServiceDesc: 'Experience our avocado plantation firsthand with guided farm tours. Perfect for students, researchers, and agriculture enthusiasts.',
    tourServiceFeatures: ['Guided grove walks', 'Organic method demonstrations', 'Team meet & greet', 'Fresh avocado sampling'],
    bookTourService: 'Book a Tour',
    consultation: 'Consultation Services',
    consultationDesc: 'Expert consultation for agricultural businesses, investors, and government programs looking to develop avocado farming initiatives.',
    consultationFeatures: ['Feasibility studies', 'Farm setup guidance', 'Sustainability planning', 'Market analysis'],
    getConsultation: 'Get Consultation',
    communityOutreach: 'Community Outreach Programs',
    communityOutreachDesc: 'Empowering local communities through education, employment, and sustainable development initiatives.',
    outreachFeatures: ['Farmer cooperatives', 'Youth employment programs', 'Women empowerment initiatives', 'Environmental education'],
    ourPrograms: 'Our Programs',
    
    // Training Detail
    trainingPrograms: 'Agricultural Training Programs',
    trainingText1: 'Our comprehensive training programs are designed to transform aspiring farmers into successful agricultural entrepreneurs. With over 500 farmers trained annually, we have the expertise and resources to help you succeed.',
    trainingText2: 'Participants learn everything from soil preparation and planting techniques to harvest management and market access. Our hands-on approach ensures practical skills that can be immediately applied.',
    farmersTrained: 'Farmers Trained',
    experience: 'Years Experience',
    practicalTraining: 'Practical Training',
    
    // Farm Tours Detail
    farmToursDetail: 'Farm Tours & Educational Visits',
    farmToursText1: 'Experience the beauty and innovation of our avocado plantation through guided farm tours. Perfect for schools, universities, agricultural groups, and curious visitors.',
    farmToursText2: 'Our tours include walking through the groves, learning about organic farming methods, meeting our team, and sampling fresh avocados. It is an educational and unforgettable experience.',
    tourOptions: 'Tour Options',
    
    // Products Page
    productsHero: 'Our Products',
    productsHeroSubtitle: 'Premium organic avocados grown with sustainable farming practices',
    featuredProducts: 'Featured Products',
    productsSubtitle: 'Choose from our range of premium organic avocados, perfect for any need',
    premiumOrganic: 'Premium Organic Avocados',
    premiumOrganicDesc: 'Hand-picked, premium quality organic avocados perfect for restaurants, hotels, and households.',
    perKg: 'per kg',
    bulkOrders: 'Bulk Orders for Restaurants',
    bulkOrdersDesc: 'Economical bulk orders designed for restaurants, cafes, and food service businesses.',
    minOrder: 'min 50kg',
    farmFresh: 'Farm-Fresh Selection',
    farmFreshDesc: 'Direct from our farm to your table. Experience the freshest avocados possible.',
    perBox: 'per box (5kg)',
    mostPopular: 'Most Popular',
    organicCert: 'Organic Certification',
    organicCertDesc: 'All our products are certified organic by recognized agricultural authorities',
    qualityGuarantee: 'Quality Guarantee',
    qualityGuaranteeDesc: 'We guarantee the quality and freshness of every avocado we sell',
    fastDelivery: 'Fast Delivery',
    fastDeliveryDesc: 'Quick and reliable delivery to ensure maximum freshness',
    readyToOrder: 'Ready to Order?',
    readyToOrderSubtitle: 'Contact us today to place your order or learn more about our products',
    contactForOrders: 'Contact for Orders',
    learnAboutServices: 'Learn About Services',
    
    // Gallery Page
    galleryHero: 'Gallery & Media',
    galleryHeroSubtitle: 'Explore our farm through videos and photos showcasing sustainable avocado farming',
    youtubeVideos: 'YouTube Videos',
    watchVideos: 'Watch Our Videos',
    videosSubtitle: 'Educational content about our farming practices, farm tours, and agricultural insights',
    photoGallery: 'Photo Gallery',
    browsePhotos: 'Browse through our collection of photos showcasing our farm, team, and products',
    
    // Contact Page
    contactHero: 'Contact Us',
    contactHeroSubtitle: 'Get in touch with us for orders, inquiries, or to book a farm tour',
    sendMessage: 'Send Us a Message',
    contactSubtitle: 'Have questions about our products or services? We would love to hear from you.',
    fullName: 'Full Name',
    emailAddress: 'Email Address',
    phoneNumber: 'Phone Number',
    subject: 'Subject',
    message: 'Message',
    howCanHelp: 'How can we help?',
    yourMessage: 'Your message here...',
    sendMessageBtn: 'Send Message',
    location: 'Location',
    businessHours: 'Business Hours',
    quickContact: 'Quick Contact',
    quickContactSubtitle: 'Prefer a quick chat? Reach out to us directly!',
    findUs: 'Find Us on the Map',
    findUsSubtitle: 'Visit our farm in Shyara, Agricultural Development Zone',
    
    // Footer
    footerAbout: 'Premium organic avocados from Shyara, grown with sustainable practices and a commitment to community empowerment.',
    quickLinks: 'Quick Links',
    contactInfo: 'Contact Info',
    allRights: 'All rights reserved.',
    
    // Language Popup
    selectLanguage: 'Select Your Preferred Language',
    chooseLanguage: 'Please choose your language to continue',
  },
  rw: {
    // Navigation
    home: 'Ahabanza',
    about: 'Kubitse',
    services: 'Serivisi',
    gallery: 'Ishusho',
    products: 'Ibicuruzwa',
    contact: 'Twandikire',
    
    // Header
    goldenGrove: 'Golden Grove',
    avocadoFarm: 'Ishamba rya Avocado',
    
    // Hero Section
    heroTitle: 'Golden Grove',
    heroTitleAccent: 'Ishamba rya Avocado',
    heroSubtitle: 'Dukura avocado zitBOSE ifite byiza hamwe nibitekerezo bishoboje kugira ngo duhire intera no kurengeraibidukikije.',
    heroCTA1: 'Ibicuruzwa',
    heroCTA2: 'Fata Tour y\'ishamba',
    
    // Mission
    missionTitle: 'Intego Yacu',
    missionSubtitle: 'Kuri Golden Grove, twizerako gutera ibitoki bisohokera avokaodo gusa - ariko dushaka guhindura ibirenge kugira ngo tugire amahirwe kubuntu.',
    sustainability: 'Kurengeraibidukikije',
    sustainabilityDesc: 'Dukora ibishoboka byose kugira ngo tibongerere ibirenge kugira na bimukoni',
    quality: 'Ifishi',
    qualityDesc: 'Avocado zitBOSE zifite byiza zikurikizwamo n\'ibitekerezo',
    community: 'Umuryango',
    communityDesc: 'Gufasha abatunduzi ba le no gush创造 imbata zigezweho',
    
    // Features
    featuresTitle: 'Ntidushobora Guhora',
    featuresSubtitle: 'Ibyiringiro byacu bitandukanye n\'ibindi bishambati',
    provenTrack: 'Ibyiringiro',
    provenTrackDesc: 'Imyaka 15+ y\'ubushakashatsi bushushobozi, ugereranije n\'avokaodo zifite byiza',
    certifiedOrganic: 'Ibyo twifashishije',
    certifiedOrganicDesc: 'Nta maboko yishushanyo cyangwa ibikomoka kugikaguru',
    awardWinning: 'Ibyifashishijwe',
    awardWinningDesc: 'Mugihe yose ibibwirizwa bimwebwe',
    communityDriven: 'Umuryango',
    communityDrivenDesc: 'Abakozi 50+ n\'ingendo zifashishijwe',
    environmental: 'Kurengeraibidukikije',
    environmentalDesc: 'Ibyifashishijwe birakora no gutema amazi',
    idealLocation: 'Aho twariye',
    idealLocationDesc: 'Ahantu heza hifashishwa avokaodo',
    
    // Statistics
    trees: 'Ibitoki',
    workers: 'Abakozi',
    years: 'Imyaka',
    farmers: 'Abahinzi',
    
    // Location
    locationTitle: 'Tugere kuri Shyara',
    locationSubtitle: 'Reba ikiganiro cyishamba',
    getDirections: 'Fata inzira',
    farmTours: 'Tour y\'ishamba',
    tourBenefits: ['Inzira mu bitoki', 'Mumva ibitekerezo', 'Uwakire', 'Ugere avokaodo zifite byiza'],
    bookTour: 'Fata Tour',
    
    // Testimonials
    testimonialsTitle: 'Ibyavuzwe n\'ababajijwe',
    testimonialsSubtitle: 'Twizeranijwe n\'ibigo n\'abahinzi',
    
    // CTA
    ctaTitle: 'Witeguye kugereranije?',
    ctaSubtitle: 'Twandikire uyumunsi kugira ngo wumve ibindi',
    viewProducts: 'Loka Ibicuruzwa',
    contactUs: 'Twandikire',
    
    // About Page
    ourStory: 'Ihistory yacu',
    storyText1: 'Hashize imyaka 15+, Golden Grove yatangiye n\'icyo twibwiraga: gutera avokaodo zifite byiza twifashishije n\'ikigega.',
    storyText2: 'Icyatangiye nk\'umuryango mutoya kugaba biteye ibigo bibiri bitandukanye, hamwe nibitoki 10,000 n\'abakozi 50+.',
    storyText3: 'Ibyifashishijwe byacu byatunze ibihembo kandi byifashishijwe n\'ibigo bitandukanye.',
    yearsOfExcellence: 'Imyaka y\'ibyifashishijwe',
    
    missionVision: 'Intego & Ibyo Twibwiraga',
    ourMission: 'Intego yacu',
    missionText: 'Gutera avokaodo zifite byiza no gukoresha ibitekerezo byifashishijwe, kugira ngo tubeho kandi duhindure umuryango.',
    ourVision: 'Ibyo Twibwiraga',
    visionText: 'Kuba ibigo bimwebwe mu buhinzi bufite byifashishijwe mu Africa.',
    
    coreValues: 'Ibyifashishijwe',
    valuesSubtitle: 'Ibyifashishijwe birinda ikigega no gushoboza ifishi',
    
    farmingPractices: 'Ibyo Dukora',
    farmingSubtitle: 'Ibyifashishijwe birinda ikigega no gushoboza ifishi',
    organicSoil: 'Kurengera Ikigega',
    organicSoilDesc: 'Dukoresha ibikomoka k\'ibihembo kugira ngo ibigega bike ubutaka.',
    waterConservation: 'Kugira Amazi',
    waterConservationDesc: 'Dukoresha amazi menshi kugira ngo tutagira ikibazo.',
    pestManagement: 'Kurwanya Inda',
    pestManagementDesc: 'Dukoresha ibintu ngendanwa kugira ngo turinde ibitoki.',
    sustainableHarvest: 'Kugira Umusaruro',
    sustainableHarvestDesc: 'Ibyo dukora birinda ibitoki kugira ngo zigerane.',
    continuousInnovation: 'Kureka',
    continuousInnovationDesc: 'Dukora ibintu bishya buri gihe.',
    
    // Team
    leadershipTeam: 'Abayobozi',
    teamSubtitle: 'Fata aba bakuru bafite intego',
    keyAchievements: 'Ibyakozwe',
    teamMembers: 'Abakozi',
    dedication: 'Ibyifashishijwe',
    farmCare: 'Kwigaba',
    joinOurTeam: 'Wese nawe',
    joinTeamSubtitle: 'Fata ingendo zifashishijwe',
    exploreCareers: 'Reba ibikoresho',
    
    // Services Page
    servicesHero: 'Serivisi',
    servicesHeroSubtitle: 'Ibicuruzwa bifite byifashishijwe kugira ngo abantu bakure',
    whatWeOffer: 'Ibyo Dutanga',
    servicesSubtitle: 'Kuva mubicuruzwa byifashishijwe kugira ngo nibiti byifashishijwe',
    cultivation: 'Ubwokero',
    cultivationDesc: 'Avokaodo zifite byiza zikurwa mu ishamba. Duzura mu buryo butaziguye.',
    cultivationFeatures: ['Imiterere myiza', 'Umusaruro uri hejuru', 'Ifishi yifashishijwe', 'Imikoreshereze myinshi'],
    orderNow: 'Odera',
    training: 'Ingingo',
    trainingDesc: 'Ingingo kugira ngo abantu bagerane ibitekerezo byifashishijwe.',
    trainingFeatures: ['Ingingo y\'ibishakashatsi', 'Ibyifashishijwe', 'Imigabane y\'ubucuruzi', 'Ubufatane'],
    learnMore: 'Zina',
    farmToursService: 'Tours',
    farmToursServiceDesc: 'Ugereranije wifashishije tours.',
    tourServiceFeatures: ['Tours mu bitoki', 'Ibyifashishijwe', 'Uwakira', 'Ugere avokaodo'],
    bookTourService: 'Fata Tour',
    consultation: 'Inama',
    consultationDesc: 'Inama kugira ngo abantu bakure.',
    consultationFeatures: ['Ibyifashishijwe', 'Imigabane', 'Ibyifashishijwe', 'Imikoreshereze'],
    getConsultation: 'Fata Inama',
    communityOutreach: 'Umuryango',
    communityOutreachDesc: 'Gufasha umuryango.',
    outreachFeatures: ['Ibyifashishijwe', 'Imirimo', 'Ibyifashishijwe', 'Ibyigishijwe'],
    ourPrograms: 'Porogaramu',
    
    // Products Page
    productsHero: 'Ibicuruzwa',
    productsHeroSubtitle: 'Avokaodo zifite byiza',
    featuredProducts: 'Ibicuruzwa byifashishijwe',
    productsSubtitle: 'Hitamo mu bicuruzwa byifashishijwe',
    premiumOrganic: 'Avokaodo zifite byiza',
    premiumOrganicDesc: 'Avokaodo zifite byiza zifite byifashishijwe.',
    perKg: 'ku kg',
    bulkOrders: 'Ibicuruzwa byinshi',
    bulkOrdersDesc: 'Ibicuruzwa byinshi kugira ngo abantu bakure.',
    minOrder: 'kg 50',
    farmFresh: 'Ibicuruzwa',
    farmFreshDesc: 'Kuva kwishamba uteganirije.',
    perBox: 'ku box (5kg)',
    mostPopular: 'Byifashishijwe cyane',
    organicCert: 'Ibyifashishijwe',
    organicCertDesc: 'Ibicuruzwa byifashishijwe',
    qualityGuarantee: 'Ifishi',
    qualityGuaranteeDesc: 'Twifashishije ifishi.',
    fastDelivery: 'Kugeza buhoro',
    fastDeliveryDesc: 'Kugeza buhoro.',
    readyToOrder: 'Witeguye?',
    readyToOrderSubtitle: 'Twandikire uyumunsi.',
    contactForOrders: 'Twandikire',
    learnAboutServices: 'Zina serivisi',
    
    // Gallery Page
    galleryHero: 'Gallery',
    galleryHeroSubtitle: 'Fata ishusho zishamba',
    youtubeVideos: 'Video',
    watchVideos: 'Loka video',
    videosSubtitle: 'Ibyigishijwe kugira ngo wumve ibitekerezo',
    photoGallery: 'Ishusho',
    browsePhotos: 'Fata ishusho',
    
    // Contact Page
    contactHero: 'Twandikire',
    contactHeroSubtitle: 'Twandikire kugira ngo wumve ibitekerezo',
    sendMessage: 'Ohereza ubutumwa',
    contactSubtitle: 'Niba ufite ibibazo, twifashishije.',
    fullName: 'Izina ryuzuye',
    emailAddress: 'Imeyili',
    phoneNumber: 'Nomero ya telephone',
    subject: 'Icyifuzo',
    message: 'Ubutumwa',
    howCanHelp: 'Wagira icyifuzo?',
    yourMessage: 'Ubutumwa...',
    sendMessageBtn: 'Ohereza',
    location: 'Aho Utuye',
    businessHours: 'Igihe kazi',
    quickContact: 'Twandikire vuba',
    quickContactSubtitle: 'Niba urashaka kuvuga, twandikire.',
    findUs: 'Fata inzira',
    findUsSubtitle: 'Tugere kuri Shyara',
    
    // Footer
    footerAbout: 'Avokaodo zifite byiza zivuye Shyara.',
    quickLinks: 'Amashusho',
    contactInfo: 'Contact Info',
    allRights: 'Rights reserved.',
    
    // Language Popup
    selectLanguage: 'Hitamo ururimi',
    chooseLanguage: 'Hitamo ururimi kugira ngo ubike',
  },
  fr: {
    // Navigation
    home: 'Accueil',
    about: 'À propos',
    services: 'Services',
    gallery: 'Galerie',
    products: 'Produits',
    contact: 'Contact',
    
    // Header
    goldenGrove: 'Golden Grove',
    avocadoFarm: 'Ferme d\'Avocat',
    
    // Hero Section
    heroTitle: 'Golden Grove',
    heroTitleAccent: 'Ferme d\'Avocat',
    heroSubtitle: 'Cultiver des avocats biologiques premium tout en pratiquant une agriculture durable et en保护ant l\'environnement.',
    heroCTA1: 'Nos Produits',
    heroCTA2: 'Réserver une Visite',
    
    // Mission
    missionTitle: 'Notre Mission',
    missionSubtitle: 'À Golden Grove, nous croyons qu\'il faut cultiver plus que des avocats - nous construisons un avenir durable.',
    sustainability: 'Durabilité',
    sustainabilityDesc: 'Engagé envers des pratiques écologiques qui保护ent nos terres',
    quality: 'Qualité',
    qualityDesc: 'Avocats biologiques cultivés avec soin et récoltés à parfaite maturité',
    community: 'Communauté',
    communityDesc: 'Autonomiser les producteurs locaux et créer des opportunités d\'emploi',
    
    // Features
    featuresTitle: 'Pourquoi Golden Grove Se Démarque',
    featuresSubtitle: 'Notre engagement envers l\'excellence nous distingue',
    provenTrack: 'Expérience Prouvée',
    provenTrackDesc: 'Plus de 15 ans d\'expérience dans la livraison d\'avocats de qualité premium',
    certifiedOrganic: 'Bio Certifié',
    certifiedOrganicDesc: 'Aucun pesticide nocif ni produits chimiques synthétiques',
    awardWinning: 'Qualité Primée',
    awardWinningDesc: 'Reconnu par les organisations agricoles líderes',
    communityDriven: 'Orienté Communauté',
    communityDrivenDesc: 'Plus de 50 travailleurs locaux et programmes de formation',
    environmental: 'Gardiens de l\'Environnement',
    environmentalDesc: 'Opérations neutres en carbone avec collecte d\'eau de pluie et énergie solaire',
    idealLocation: 'Emplacement Idéal',
    idealLocationDesc: 'Le climat optimal de Shyara pour la culture d\'avocats premium',
    
    // Statistics
    trees: 'Avocatiers',
    workers: 'Travailleurs Qualifiés',
    years: 'Années d\'Expérience',
    farmers: 'Producteurs Formés',
    
    // Location
    locationTitle: 'Visitez Notre Ferme à Shyara',
    locationSubtitle: 'Découvrez la beauté de notre plantation d\'avocats',
    getDirections: 'Itinéraire',
    farmTours: 'Visite de la Ferme',
    tourBenefits: ['Parcourez nos avocatiers', 'Apprenez les méthodes bio', 'Rencontrez notre équipe', 'Dégustez des avocats frais'],
    bookTour: 'Réserver une Visite',
    
    // Testimonials
    testimonialsTitle: 'Ce Que Disent Nos Partenaires',
    testimonialsSubtitle: 'Approuvé par les entreprises et producteurs de la région',
    
    // CTA
    ctaTitle: 'Prêt à Déguster des Avocats Premium?',
    ctaSubtitle: 'Contactez-nous pour en savoir plus sur nos produits et visites',
    viewProducts: 'Voir les Produits',
    contactUs: 'Contactez-nous',
    
    // About Page
    ourStory: 'Notre Histoire',
    storyText1: 'Fondée il y a plus de 15 ans, Golden Grove Avocado Farm a commencé avec une vision simple: cultiver des avocados biologiques premium tout en having un impact positif.',
    storyText2: 'Ce qui a commencé comme une petite exploitation familiale est devenu l\'un des producteurs leaders de la région.',
    storyText3: 'Notre engagement envers la durabilité et la qualité nous a valu une reconnaissance.',
    yearsOfExcellence: 'Années d\'Excellence',
    
    missionVision: 'Mission & Vision',
    ourMission: 'Notre Mission',
    missionText: 'Cultiver des avocados biologiques premium tout en promote la durabilité, assurer la sécurité alimentaire et responsabiliser notre communauté.',
    ourVision: 'Notre Vision',
    visionText: 'Être un modèle leader d\'agriculture durable en Afrique.',
    
    coreValues: 'Nos Valeurs',
    valuesSubtitle: 'Méthodes durables qui保护ent notre environnement',
    
    farmingPractices: 'Nos Pratiques Agricoles',
    farmingSubtitle: 'Des méthodes durables pour protéger l\'environnement',
    organicSoil: 'Gestion Biologique des Sols',
    organicSoilDesc: 'Enrichissons notre sol avec du compost naturel et de la matière organique.',
    waterConservation: 'Conservation de l\'Eau',
    waterConservationDesc: 'En utilisant des systèmes d\'irrigation avancés, nous minimisons l\'utilisation de l\'eau.',
    pestManagement: 'Lutte Intégrée',
    pestManagementDesc: 'Nous utilisons des prédateurs naturels pour gérer les parasites.',
    sustainableHarvest: 'Récolte Durable',
    sustainableHarvestDesc: 'Nos méthodes de récolte sont conçues pour protéger les arbres.',
    continuousInnovation: 'Innovation Continue',
    continuousInnovationDesc: 'Nous recherchons et implémentons constamment de nouvelles techniques.',
    
    // Team
    leadershipTeam: 'Équipe de Direction',
    teamSubtitle: 'Rencontrez les professionnels dédiés à notre mission',
    keyAchievements: 'Réalisations Clés',
    teamMembers: 'Membres de l\'Équipe',
    dedication: 'Dévouement',
    farmCare: 'Soin de la Ferme',
    joinOurTeam: 'Rejoignez Notre Équipe',
    joinTeamSubtitle: 'Faites partie de notre mission pour transformer l\'agriculture',
    exploreCareers: 'Explorer les Opportunités',
    
    // Services Page
    servicesHero: 'Services & Activités',
    servicesHeroSubtitle: 'Solutions agricoles complètes pour une agriculture durable',
    whatWeOffer: 'Ce Que Nous Offrons',
    servicesSubtitle: 'De la culture d\'avocats premium à l\'éducation communautaire',
    cultivation: 'Culture et Vente d\'Avocats',
    cultivationDesc: 'Avocats biologiques premium cultivés avec des pratiques durables.',
    cultivationFeatures: ['Variétés bio premium', 'Approvisionnement constant', 'Garantie de qualité', 'Options de commande flexibles'],
    orderNow: 'Commander',
    training: 'Programmes de Formation',
    trainingDesc: 'Formation complète pour les producteurs ambitieux.',
    trainingFeatures: ['Formation pratique', 'Certification bio', 'Gestion d\'entreprise', 'Support continu'],
    learnMore: 'En Savoir Plus',
    farmToursService: 'Visites de la Ferme',
    farmToursServiceDesc: 'Découvrez notre plantation avec des visites guidées.',
    tourServiceFeatures: ['Promenade dans les avocatiers', 'Démonstrations bio', 'Rencontre avec l\'équipe', 'Dégustation d\'avocats'],
    bookTourService: 'Réserver',
    consultation: 'Services de Conseil',
    consultationDesc: 'Conseil expert pour les entreprises agricoles.',
    consultationFeatures: ['Études de faisabilité', 'Conseil en installation', 'Planification durabilité', 'Analyse de marché'],
    getConsultation: 'Obtenir un Conseil',
    communityOutreach: 'Programmes Communautaires',
    communityOutreachDesc: 'Autonomisation des communautés locales.',
    outreachFeatures: ['Coopératives de producteurs', 'Emploi jeunes', 'Autonomisation des femmes', 'Éducation environnementale'],
    ourPrograms: 'Nos Programmes',
    
    // Products Page
    productsHero: 'Nos Produits',
    productsHeroSubtitle: 'Avocats biologiques premium cultivés avec des pratiques durables',
    featuredProducts: 'Produits en Vedette',
    productsSubtitle: 'Choisissez parmi notre gamme d\'avocats biologiques premium',
    premiumOrganic: 'Avocats Bio Premium',
    premiumOrganicDesc: 'Avocats biologiques de qualité premium cueillis à la main.',
    perKg: 'par kg',
    bulkOrders: 'Commandes en Gros',
    bulkOrdersDesc: 'Commandes économiques pour restaurants et services alimentaires.',
    minOrder: 'min 50kg',
    farmFresh: 'Sélection Ferme',
    farmFreshDesc: 'Directement de notre ferme à votre table.',
    perBox: 'par boîte (5kg)',
    mostPopular: 'Plus Populaire',
    organicCert: 'Certification Bio',
    organicCertDesc: 'Tous nos produits sont certifiés bio',
    qualityGuarantee: 'Garantie Qualité',
    qualityGuaranteeDesc: 'Nous garantissons la qualité de chaque avocat',
    fastDelivery: 'Livraison Rapide',
    fastDeliveryDesc: 'Livraison rapide et fiable',
    readyToOrder: 'Prêt à Commander?',
    readyToOrderSubtitle: 'Contactez-nous pour passer votre commande',
    contactForOrders: 'Commander',
    learnAboutServices: 'En Savoir Plus',
    
    // Gallery Page
    galleryHero: 'Galerie & Médias',
    galleryHeroSubtitle: 'Explorez notre ferme à travers vidéos et photos',
    youtubeVideos: 'Vidéos YouTube',
    watchVideos: 'Regarder Nos Vidéos',
    videosSubtitle: 'Contenu éducatif sur nos pratiques agricoles',
    photoGallery: 'Galerie Photos',
    browsePhotos: 'Parcourez notre collection de photos',
    
    // Contact Page
    contactHero: 'Contactez-nous',
    contactHeroSubtitle: 'Contactez-nous pour commander ou pour des questions',
    sendMessage: 'Envoyez un Message',
    contactSubtitle: 'Nous aimerions avoir de vos nouvelles.',
    fullName: 'Nom Complet',
    emailAddress: 'Adresse Email',
    phoneNumber: 'Téléphone',
    subject: 'Sujet',
    message: 'Message',
    howCanHelp: 'Comment pouvons-nous vous aider?',
    yourMessage: 'Votre message...',
    sendMessageBtn: 'Envoyer',
    location: 'Localisation',
    businessHours: 'Heures d\'Ouverture',
    quickContact: 'Contact Rapide',
    quickContactSubtitle: 'Préférez-vous appeler?',
    findUs: 'Trouvez-nous',
    findUsSubtitle: 'Visitez notre ferme à Shyara',
    
    // Footer
    footerAbout: 'Avocats biologiques premium de Shyara.',
    quickLinks: 'Liens Rapides',
    contactInfo: 'Coordonnées',
    allRights: 'Tous droits réservés.',
    
    // Language Popup
    selectLanguage: 'Sélectionnez Votre Langue',
    chooseLanguage: 'Veuillez choisir votre langue pour continuer',
  },
  sw: {
    // Navigation
    home: 'Nyumbani',
    about: 'Kuhusu',
    services: 'Huduma',
    gallery: 'Picha',
    products: 'Bidhaa',
    contact: 'Wasiliana',
    
    // Header
    goldenGrove: 'Golden Grove',
    avocadoFarm: 'Shamba la Avocado',
    
    // Hero Section
    heroTitle: 'Golden Grove',
    heroTitleAccent: 'Shamba la Avocado',
    heroSubtitle: 'Kulima avocado wa kiwango cha juu kwa njia endelevu wakati wa kuwasaidia jamii yetu na kulinda mazingira.',
    heroCTA1: 'Bidhaa Zetu',
    heroCTA2: 'Book Turu ya Shamba',
    
    // Mission
    missionTitle: 'Dhumuni Letu',
    missionSubtitle: 'Katika Golden Grove, tunaamini kwamba tunakuza zaidi ya avocado - tunajenga mustakabali endelevu.',
    sustainability: 'Uendelevu',
    sustainabilityDesc: 'Tumejitolea kwa mazoezi ya kijani ambayo yanalinda ardhi yetu',
    quality: 'Ubora',
    qualityDesc: 'Avocado wa kikab无机ima wa nzuri iliyokomaa katika hali bora',
    community: 'Jamii',
    communityDesc: 'Kuwawezesha wakulima wa ndoto na kuunda fursa za kazi',
    
    // Features
    featuresTitle: 'Kwa Nini Golden Grove Inachukua Fimbo',
    featuresSubtitle: 'Dhumuni letu la ubora linatutenganisha',
    provenTrack: 'Ukumbusho wa Hisa',
    provenTrackDesc: 'Zaidi ya miaka 15 ya uzoefu katika kutoa avocado wa ubora wa juu',
    certifiedOrganic: 'K Certifications ya Kiba有机',
    certifiedOrganicDesc: 'Hakuna viuatilifu au kemikali bandia - kilimo 100% cha kikab有机',
    awardWinning: 'Ubora wa Tuzo',
    awardWinningDesc: 'Imekubaliwa na mashirika ya kilimo',
    communityDriven: 'Inaongozwa na Jamii',
    communityDrivenDesc: 'Watu 50+ wa kazi na programu za mafunzo',
    environmental: 'Walinzi wa Mazingira',
    environmentalDesc: 'Shughuli za kabon-neutral na kukusanya maji ya mvua na nishati ya jua',
    idealLocation: 'Eneo Bora',
    idealLocationDesc: 'Eneo la hali ya hewa bora la Shyara kwa kilimo cha avocado',
    
    // Statistics
    trees: 'Miti ya Avocado',
    workers: 'Watu wa Utajiri',
    years: 'Miaka ya Uzoefu',
    farmers: 'Wakulima Waliofunzwa',
    
    // Location
    locationTitle: 'Tembelea Shamba Letu huko Shyara',
    locationSubtitle: 'Ona uzuri wa shamba letu la avocado',
    getDirections: 'Pata Miongo',
    farmTours: 'Turu ya Shamba',
    tourBenefits: ['Tembelea miti yetu ya avocado', 'Jifunze njia za kilimo cha kikab有机', 'Kutana na timu yetu', 'Ona avocado safi'],
    bookTour: 'Book Turu',
    
    // Testimonials
    testimonialsTitle: 'Watu Wanachosema',
    testimonialsSubtitle: 'Watiwaaminifu na biashara na wakulima',
    
    // CTA
    ctaTitle: 'Uko Tayari kwa Avocado wa Ubora wa Juu?',
    ctaSubtitle: 'Wasiliana na leo kujua zaidi kuhusu bidhaa na turu zetu',
    viewProducts: 'Tazama Bidhaa',
    contactUs: 'Wasiliana',
    
    // About Page
    ourStory: 'Hadithi Yetu',
    storyText1: 'Ilianzishwa zaidi ya miaka 15 iliyopita, Golden Grove Avocado Farm ilianza na maono rahisi: kulima avocado wa kikab有机ima wa juu.',
    storyText2: 'Ilianza kama familia ndogo lakini sasa ni moja ya watengenezaji wakuu wa eneo huko.',
    storyText3: 'Dhumuni letu la uendelevu na ubora imetushinda tuzo.',
    yearsOfExcellence: 'Miaka ya Hesabu',
    
    missionVision: 'Dhumuni & Maono',
    ourMission: 'Dhumuni Letu',
    missionText: 'Kulima avocado wa kikab有机ima wa juu wakati wa kuendeleza kilimo endelevu, kuhakikisha usalama wa Chakula, na kuwawezesha jamii yetu.',
    ourVision: 'Maono Yetu',
    visionText: 'Kuwa mfano wa kilimo endelevu Afrika.',
    
    coreValues: 'Thamani Zetu',
    valuesSubtitle: 'Njia endelevu zinazolinda mazingira na kuhakikisha ubora',
    
    farmingPractices: 'Mazoezi Yetu ya Kilimo',
    farmingSubtitle: 'Njia endelevu zinazolinda mazingira',
    organicSoil: 'Kudhibiti Udongo wa Kikaorganic',
    organicSoilDesc: 'Tunaongeza udongo wetu na kompost ya asili na kiwango cha kikaorganic.',
    waterConservation: 'Uhifadhi wa Maji',
    waterConservationDesc: 'Kutumia mifumo ya umwagiliaji ya hali ya juu, tunapunguza matumizi ya maji.',
    pestManagement: 'Kudhibiti Wadudu',
    pestManagementDesc: 'Tunatumia wanyama asili kudhibiti wadudu.',
    sustainableHarvest: 'Mavuno Endelevu',
    sustainableHarvestDesc: 'Mbinu zetu za mavuno zimeundwa kulinda miti.',
    continuousInnovation: 'Ubunifu Endelevu',
    continuousInnovationDesc: 'Tunaendelea kuchunguza na kutekeleza teknolojia mpya.',
    
    // Team
    leadershipTeam: 'Timu ya Uongozi',
    teamSubtitle: 'Kutana na wataalamu wetu',
    keyAchievements: 'Mafanikio muhimu',
    teamMembers: 'Wajibu wa Timu',
    dedication: 'Kujitolea',
    farmCare: 'Huduma ya Shamba',
    joinOurTeam: 'Jiunge na Timu Yetu',
    joinTeamSubtitle: 'Kuwa sehemu ya dhumuni letu',
    exploreCareers: 'Chunguza Fursa za Kazi',
    
    // Services Page
    servicesHero: 'Huduma & Shughuli',
    servicesHeroSubtitle: 'Suludi za kilimo endelevu',
    whatWeOffer: 'Tunatoa Nini',
    servicesSubtitle: 'Kutoka kilimo cha avocado hadi elimu ya jamii',
    cultivation: 'Kilimo na Mauzo ya Avocado',
    cultivationDesc: 'Avocado wa kikab有机ima wa juu wanalimwa kwa mazoezi endelevu.',
    cultivationFeatures: ['Aina bora za kikab有机', 'Ugavi wa kudumu', 'Dhamana ya ubora', 'Chaguzi nyingi za agizo'],
    orderNow: 'Agiza Sasa',
    training: 'Programu za Mafunzo',
    trainingDesc: 'Mafunzo kamili kwa wakulima watarajia.',
    trainingFeatures: ['Mafunzo ya vitendo', 'Ukaguzi wa kikab有机', 'Utawala wa biashara', 'Msaada wa kudumu'],
    learnMore: 'Jua Zaidi',
    farmToursService: 'Turu za Shamba na Ziara',
    farmToursServiceDesc: 'Ona shamba letu la avocado kwa safari za kiongozi.',
    tourServiceFeatures: ['Safari za miongo', 'Maonyesho ya kikab有机', 'Kutana na timu', 'Kutaste avocado safi'],
    bookTourService: 'Book Safari',
    consultation: 'Huduma za Ushauri',
    consultationDesc: 'Ushauri wa wataalamu kwa biashara ya kilimo.',
    consultationFeatures: ['Masomo ya uwezekano', 'Miongo ya kuanzisha', 'Mipango ya uendelevu', 'Uchambuzi wa soko'],
    getConsultation: 'Pata Ushauri',
    communityOutreach: 'Programu za Jamii',
    communityOutreachDesc: 'Kuwezesha jamii za ndoto kwa elimu, ajira, na maendeleo endelevu.',
    outreachFeatures: ['Chama cha wakulima', 'Ajira kwa vijana', 'Kuwezesha wanawake', 'Elimu ya mazingira'],
    ourPrograms: 'Programu Zetu',
    
    // Products Page
    productsHero: 'Bidhaa Zetu',
    productsHeroSubtitle: 'Avocado wa kikab有机ima wa juu wanalimwa kwa mazoezi endelevu',
    featuredProducts: 'Bidhaa Zinazoonyeshwa',
    productsSubtitle: 'Chagua kati ya bidhaa zetu za avocado',
    premiumOrganic: 'Avocado wa Kiori wa Premium',
    premiumOrganicDesc: 'Avocado wa kikab有机ima wa juu bora kwa hoteli na nyumba.',
    perKg: 'kwa kg',
    bulkOrders: 'Oda nyingi kwa Hotel',
    bulkOrdersDesc: 'Oda za kiuchumi kwa hoteli, kafeteria, na huduma za Chakula.',
    minOrder: 'min 50kg',
    farmFresh: 'Uchaguzi wa Shamba',
    farmFreshDesc: 'Moja kwa moja kutoka shamba letu kwenye meza yako.',
    perBox: 'kwa sanduku (5kg)',
    maarufuZaidi: 'Maarufu Zaidi',
    organicCert: 'Ukaguzi wa Kika有机',
    organicCertDesc: 'Bidhaa zetu zote zimeidhinishwa kuwa za kikab有机',
    qualityGuarantee: 'Dhamana ya Ubora',
    qualityGuaranteeDesc: 'Tunahakikisha ubora wa kila avocado tunauza',
    fastDelivery: 'Utumaji wa Haraka',
    fastDeliveryDesc: 'Utumaji wa haraka na wa kuaminika',
    readyToOrder: 'Uko Tayari Kuagiza?',
    readyToOrderSubtitle: 'Wasiliana na leo kuweka agizo au kujua zaidi',
    contactForOrders: 'Wasiliana kwa Agizo',
    learnAboutServices: 'Jua Kuhusu Huduma',
    
    // Gallery Page
    galleryHero: 'Picha na Vyombo vya Habari',
    galleryHeroSubtitle: 'Gundua shamba letu kupitia video na picha',
    youtubeVideos: 'Video za YouTube',
    watchVideos: 'Tazama Video Zetu',
    videosSubtitle: 'Maudhui ya elimu kuhusu mazoezi yetu ya kilimo',
    photoGallery: 'Picha za Picha',
    browsePhotos: 'Vinjari kwenye mkusanyiko wetu wa picha',
    
    // Contact Page
    contactHero: 'Wasiliana Nasi',
    contactHeroSubtitle: 'Wasiliana nasi kwa agizo au maswali',
    sendMessage: 'Tuma Ujumbe',
    contactSubtitle: 'Una maswali kuhusu bidhaa au huduma zetu? Tungependa kusikia kutoka kwako.',
    fullName: 'Jina Kamili',
    emailAddress: 'Barua pepe',
    phoneNumber: 'Nambari ya Simu',
    subject: 'Suala',
    message: 'Ujumbe',
    howCanHelp: 'Tunaweza kusaidia vipi?',
    yourMessage: 'Ujumbe wako hapa...',
    sendMessageBtn: 'Tuma',
    location: 'Eneo',
    businessHours: 'Saa za Kazi',
    quickContact: 'Wasiliana Haraka',
    quickContactSubtitle: 'Unapendelea kuzungumza? Wasiliana nasi moja kwa moja.',
    findUs: 'Tupate',
    findUsSubtitle: 'Tembelea shamba letu huko Shyara',
    
    // Footer
    footerAbout: 'Avocado wa kikab有机ima wa juu kutoka Shyara.',
    quickLinks: 'Viungo vya Haraka',
    contactInfo: 'Maelezo ya Mawasiliano',
    allRights: 'Haki zote zimehifadhiwa.',
    
    // Language Popup
    selectLanguage: 'Chagua Lugha Yako',
    chooseLanguage: 'Tafadhali chagua lugha yako kuendelea',
  }
}

const LanguageContext = createContext()

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('golden-grove-language')
      if (saved) return saved
    }
    return 'en'
  })

  const [showPopup, setShowPopup] = useState(false)

  useEffect(() => {
    const saved = localStorage.getItem('golden-grove-language')
    if (!saved) {
      const timer = setTimeout(() => {
        setShowPopup(true)
      }, 1000)
      return () => clearTimeout(timer)
    }
  }, [])

  const changeLanguage = (lang) => {
    setLanguage(lang)
    localStorage.setItem('golden-grove-language', lang)
    setShowPopup(false)
  }

  const t = (key) => {
    return translations[language]?.[key] || translations.en[key] || key
  }

  return (
    <LanguageContext.Provider value={{ language, changeLanguage, t, showPopup, setShowPopup }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider')
  }
  return context
}
