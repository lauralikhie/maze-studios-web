export interface DentalTreatment {
  id: string;
  category: 'Preventive' | 'Cosmetic' | 'Restorative' | 'Orthodontics';
  name: string;
  duration: string;
  description: string;
}

export interface DentalDoctor {
  name: string;
  role: string;
  qualification: string;
  image: string;
}

export const dentalDemoData = {
  clinicName: 'Verve Dental Studio',
  tagline: 'Preventive, Cosmetic & Implant Dentistry',
  phone: '+91 [DEMO_PHONE]',
  address: '42 Cathedral Road, Sample Medical District',
  hours: 'Mon – Sat: 9:30 AM – 7:30 PM',
  treatments: [
    {
      id: 'checkup',
      category: 'Preventive',
      name: 'Comprehensive Digital Checkup & Scaling',
      duration: '45 mins',
      description:
        'Low-radiation digital X-rays, ultrasonic cleaning, and a clear, pressure-free oral health plan.',
    },
    {
      id: 'whitening',
      category: 'Cosmetic',
      name: 'Enamel-Safe Teeth Whitening',
      duration: '60 mins',
      description:
        'Clinically calibrated whitening designed to brighten your smile while minimizing tooth sensitivity.',
    },
    {
      id: 'veneers',
      category: 'Cosmetic',
      name: 'Minimal-Prep Porcelain Veneers',
      duration: '2 visits',
      description:
        'Custom-shaded ceramic veneers crafted for natural translucency and balanced facial harmony.',
    },
    {
      id: 'implants',
      category: 'Restorative',
      name: 'Guided Dental Implants',
      duration: 'Phased care',
      description:
        '3D-planned titanium implants that restore natural chewing strength and long-term jawbone health.',
    },
    {
      id: 'aligners',
      category: 'Orthodontics',
      name: 'Clear Aligner Therapy',
      duration: '6–14 months',
      description:
        'Discreet, removable aligners mapped with 3D intraoral scanning—no messy putty impressions.',
    },
    {
      id: 'root-canal',
      category: 'Restorative',
      name: 'Microscope-Assisted Endodontics',
      duration: '60 mins',
      description:
        'Gentle, single-sitting root canal care using rotary instruments and local comfort protocols.',
    },
  ] satisfies DentalTreatment[],
  doctors: [
    {
      name: 'Dr. Ananya Menon (Sample)',
      role: 'Lead Prosthodontist & Implantologist',
      qualification: 'MDS Prosthodontics',
      image:
        'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=600&q=80',
    },
    {
      name: 'Dr. Vikram Rao (Sample)',
      role: 'Cosmetic & Restorative Specialist',
      qualification: 'MDS Conservative Dentistry',
      image:
        'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=600&q=80',
    },
    {
      name: 'Dr. Priya Nair (Sample)',
      role: 'Orthodontist & Aligner Specialist',
      qualification: 'MDS Orthodontics',
      image:
        'https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&w=600&q=80',
    },
  ] satisfies DentalDoctor[],
};

export interface MenuItem {
  id: string;
  category: 'Small Plates' | 'Wood-Fired Mains' | 'Breads & Sides' | 'Desserts & Drinks';
  name: string;
  price: string;
  description: string;
  tag?: 'Veg' | "Chef's Special";
}

export const restaurantDemoData = {
  name: 'Saffron & Ember',
  subtitle: 'Wood-Fired Contemporary Kitchen',
  address: '18 Boat Club Avenue, Sample Culinary Quarter',
  hours: [
    { days: 'Tuesday – Friday', time: '12:30 PM – 3:30 PM · 6:30 PM – 11:00 PM' },
    { days: 'Saturday – Sunday', time: '12:00 PM – 11:30 PM' },
    { days: 'Monday', time: 'Closed' },
  ],
  menu: [
    {
      id: 'charred-burrata',
      category: 'Small Plates',
      name: 'Charred Heirloom Tomato & Burrata',
      price: '₹540',
      description: 'Smoked chili oil, toasted sourdough crumbs, sweet basil.',
      tag: 'Veg',
    },
    {
      id: 'spiced-lamb',
      category: 'Small Plates',
      name: 'Ember-Roasted Lamb Skewers',
      price: '₹690',
      description: 'Black pepper glaze, pickled shallots, mint labneh.',
      tag: "Chef's Special",
    },
    {
      id: 'truffle-mushroom',
      category: 'Wood-Fired Mains',
      name: 'Wild Mushroom & Saffron Risotto',
      price: '₹860',
      description: 'Aged parmesan crisp, roasted oyster mushrooms, herb butter.',
      tag: 'Veg',
    },
    {
      id: 'cedar-salmon',
      category: 'Wood-Fired Mains',
      name: 'Cedar-Plank Roasted Sea Bass',
      price: '₹1,240',
      description: 'Fennelvelouté, charred baby potatoes, preserved lemon.',
      tag: "Chef's Special",
    },
    {
      id: 'garlic-flatbread',
      category: 'Breads & Sides',
      name: 'Blistered Garlic & Rosemary Flatbread',
      price: '₹320',
      description: '48-hour fermented dough baked on volcanic stone.',
      tag: 'Veg',
    },
    {
      id: 'charred-broccolini',
      category: 'Breads & Sides',
      name: 'Wood-Charred Broccolini & Almonds',
      price: '₹390',
      description: 'Brown butter emulsion, toasted almond flakes, sea salt.',
      tag: 'Veg',
    },
    {
      id: 'burnt-cheesecake',
      category: 'Desserts & Drinks',
      name: 'Cardamom Basque Cheesecake',
      price: '₹480',
      description: 'Caramelized crust, warm dark chocolate pour.',
      tag: 'Veg',
    },
    {
      id: 'hibiscus-spritz',
      category: 'Desserts & Drinks',
      name: 'Smoked Hibiscus & Ginger Cooler',
      price: '₹290',
      description: 'House-brewed hibiscus reduction, fresh lime, sparkling water.',
      tag: 'Veg',
    },
  ] satisfies MenuItem[],
};

export interface PropertyListing {
  id: string;
  title: string;
  location: string;
  type: 'Villa' | 'Penthouse' | 'Commercial';
  status: 'Ready to Move' | 'New Launch';
  price: string;
  area: string;
  specs: string;
  image: string;
  summary: string;
  features: string[];
}

export const realEstateDemoData = {
  brandName: 'Aurelia Estates',
  tagline: 'Architectural Residences & Commercial Spaces',
  listings: [
    {
      id: 'courtyard-villa',
      title: 'The Courtyard Pavilion Villa',
      location: 'ECR Coastal Belt',
      type: 'Villa',
      status: 'Ready to Move',
      price: '₹4.85 Cr',
      area: '4,200 sq. ft.',
      specs: '4 Bed · Private Pool · Garden Courtyard',
      image:
        'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=900&q=80',
      summary:
        'A light-filled contemporary residence organized around a central water court, natural limestone floors, and double-height living spaces.',
      features: [
        'Double-height living pavilion',
        'Private lap pool & landscaped deck',
        'Solar-ready roof & rainwater harvesting',
        '24/7 gated security',
      ],
    },
    {
      id: 'skyline-penthouse',
      title: 'Skyline Terrace Penthouse',
      location: 'Boat Club Enclave',
      type: 'Penthouse',
      status: 'New Launch',
      price: '₹6.20 Cr',
      area: '3,650 sq. ft.',
      specs: '3 Bed · Wrap-Around Terrace · Private Lift',
      image:
        'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=80',
      summary:
        'Full-floor sky residence featuring floor-to-ceiling acoustic glazing, Italian marble finishes, and panoramic tree-canopy views.',
      features: [
        'Private elevator lobby',
        '1,100 sq. ft. landscaped sky terrace',
        'Smart climate & lighting automation',
        'EV charging bays',
      ],
    },
    {
      id: 'atelier-workspace',
      title: 'One Central Design Suites',
      location: 'Nungambakkam High Road',
      type: 'Commercial',
      status: 'Ready to Move',
      price: '₹3.40 Cr',
      area: '2,800 sq. ft.',
      specs: 'Boutique Floor · 18 Workstations · Boardroom',
      image:
        'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=900&q=80',
      summary:
        'Turnkey Grade-A boutique office floor tailored for architectural practices, medical specialists, or consulting firms.',
      features: [
        'Column-free modular floorplate',
        '100% power backup & fiber redundancy',
        'Dedicated visitor lounge',
        'Basement valet parking',
      ],
    },
    {
      id: 'veranda-house',
      title: 'Teak & Travertine Residence',
      location: 'Besant Nagar',
      type: 'Villa',
      status: 'New Launch',
      price: '₹5.10 Cr',
      area: '3,900 sq. ft.',
      specs: '4 Bed · Sea Breeze Veranda · Home Studio',
      image:
        'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=900&q=80',
      summary:
        'Coastal modern home designed for cross-ventilation, shaded timber verandas, and quiet indoor-outdoor living.',
      features: [
        'Burma teak louvers & shaded verandas',
        'Dedicated ground-floor home studio',
        'Modular chef kitchen',
        '5-minute walk to the promenade',
      ],
    },
  ] satisfies PropertyListing[],
};
