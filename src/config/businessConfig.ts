/**
 * CENTRAL BUSINESS CONFIGURATION — SOAPS 'N SUDS
 * -------------------------------------------------------------------------
 * Edit this single file before launch to update:
 * - Phone number, WhatsApp number, email address, street address, and hours
 * - Which proposed laundry services are confirmed and active
 * - Service titles, descriptions, and enquiry options
 *
 * NOTE: Placeholders marked with "[ ... — Add Before Launch ]" are intentional
 * so no unverified details are published prematurely.
 */

export type ServiceCategoryGroup =
  | 'all'
  | 'wash-dry'
  | 'fold-iron'
  | 'bedding-bulky'
  | 'general';

export type ServiceIconKey =
  | 'washing'
  | 'drying'
  | 'fold'
  | 'ironing'
  | 'bedding'
  | 'bulky'
  | 'enquiry';

export interface LaundryServiceItem {
  id: string;
  code: string;
  title: string;
  description: string;
  categoryGroup: Exclude<ServiceCategoryGroup, 'all'>;
  icon: ServiceIconKey;
  image?: string;
  imageAlt?: string;
  /** Toggle to false to hide a service before launch, or update verificationNote once confirmed. */
  enabled: boolean;
  isProposed: boolean;
  verificationNote: string;
  enquiryPromptHint: string;
}

export interface WhyChooseItem {
  id: string;
  number: string;
  title: string;
  description: string;
  icon: 'clock' | 'sparkles' | 'smile' | 'layers';
  surfaceTone: 'sky' | 'mint' | 'light' | 'white';
}

export interface HowItWorksStep {
  stepNumber: string;
  label: string;
  title: string;
  description: string;
  icon: 'message' | 'list' | 'check' | 'bag';
}

export const businessConfig = {
  brand: {
    name: "SOAPS 'N SUDS",
    tagline: 'Freshness You Can Feel.',
    suburb: 'Hunters Retreat',
    city: 'Gqeberha',
    province: 'Eastern Cape',
    country: 'South Africa',
    fullLocation: 'Hunters Retreat, Gqeberha, Eastern Cape, South Africa',
  },

  /**
   * CONTACT & OPERATING DETAILS
   * Replace the placeholder strings below with verified business details before launch.
   */
  contact: {
    phone: '[Phone Number — Add Before Launch]',
    phoneConfigured: false,
    whatsapp: '[WhatsApp Number — Add Before Launch]',
    whatsappConfigured: false,
    email: '[Email Address — Add Before Launch]',
    emailConfigured: false,
    streetAddress: '[Exact Street Address — Hunters Retreat, Gqeberha]',
    addressConfigured: false,
    operatingHours: '[Operating Hours — Add Before Launch]',
    hoursConfigured: false,
    collectionNote:
      'Collection and drop-off arrangements can be discussed directly when submitting an enquiry.',
  },

  hero: {
    tagline: 'Freshness You Can Feel.',
    headline: 'FRESH LAUNDRY. FRESH FEELING.',
    supportingHeadline: "Life gets busy. Let SOAPS 'N SUDS help make laundry day easier.",
    description:
      'Your local laundry destination in Hunters Retreat, offering convenient laundry solutions to help keep your clothes fresh, clean and ready to wear.',
    primaryCta: 'Explore Our Services',
    secondaryCta: 'Contact Us',
    heroImage: '/src/assets/images/hero_laundromat_1796891728811.jpg',
    heroImageAlt:
      'Bright modern SOAPS N SUDS style laundromat interior with front-loading washing machines and freshly folded white and turquoise towels',
  },

  about: {
    heading: 'GET TO KNOW SOAPS ’N SUDS',
    paragraphs: [
      "At SOAPS 'N SUDS, we believe that laundry should be simple, convenient and stress-free.",
      'Located in Hunters Retreat, Gqeberha, our goal is to make everyday laundry care easier for the local community.',
      "Whether you're dealing with a busy schedule, a growing household or simply need a little help with your laundry, we're here to help you explore convenient laundry solutions.",
      'We believe in fresh laundry, friendly service and making laundry day a little easier.',
    ],
    image: '/src/assets/images/about_folded_linen_1796891727626.jpg',
    imageAlt:
      'Neatly folded stacks of crisp white and sky-blue cotton towels and fresh linen on a clean surface',
    audienceHighlights: [
      'Local households & growing families',
      'Working professionals in Gqeberha',
      'Students needing everyday laundry help',
    ],
  },

  servicesSection: {
    heading: 'LAUNDRY MADE EASY',
    subtitle:
      'From everyday clothing to larger household items, explore our laundry service options.',
    proposedNotice:
      'Service availability, pricing, and collection arrangements are confirmed directly with the business upon enquiry.',
  },

  /**
   * PROPOSED SERVICE CATEGORIES (A – G)
   * Owners can enable/disable items or edit titles and descriptions here.
   */
  services: [
    {
      id: 'washing-services',
      code: 'A',
      title: 'Washing Services',
      description:
        'Keep your everyday clothing fresh and clean with convenient laundry washing solutions.',
      categoryGroup: 'wash-dry',
      icon: 'washing',
      image: '/src/assets/images/service_washing_1796891726559.jpg',
      imageAlt: 'Commercial front-loading washing machine in a clean bright laundry room',
      enabled: true,
      isProposed: true,
      verificationNote: 'Proposed service · Confirm availability & pricing on enquiry',
      enquiryPromptHint: 'e.g., Everyday clothes, approximate weight or number of baskets',
    },
    {
      id: 'drying-services',
      code: 'B',
      title: 'Drying Services',
      description: 'Get your laundry dried and ready for the next step.',
      categoryGroup: 'wash-dry',
      icon: 'drying',
      image: '/src/assets/images/hero_laundromat_1796891728811.jpg',
      imageAlt: 'Row of commercial dryers and washing machines in a bright modern laundromat',
      enabled: true,
      isProposed: true,
      verificationNote: 'Proposed service · Confirm availability & pricing on enquiry',
      enquiryPromptHint: 'e.g., Damp laundry loads needing tumble drying',
    },
    {
      id: 'wash-dry-fold',
      code: 'C',
      title: 'Wash, Dry and Fold',
      description:
        'A convenient laundry solution for customers looking to have their clothing washed, dried and neatly folded.',
      categoryGroup: 'fold-iron',
      icon: 'fold',
      image: '/src/assets/images/service_wash_fold_1796891726649.jpg',
      imageAlt: 'Neatly folded everyday clothes stacked in a clean woven laundry basket',
      enabled: true,
      isProposed: true,
      verificationNote: 'Proposed service · Confirm availability & pricing on enquiry',
      enquiryPromptHint: 'e.g., Weekly household laundry, number of bags or baskets',
    },
    {
      id: 'ironing-services',
      code: 'D',
      title: 'Ironing Services',
      description:
        'Keep your clothing looking neat and presentable with ironing assistance.',
      categoryGroup: 'fold-iron',
      icon: 'ironing',
      image: '/src/assets/images/service_ironing_1796891727811.jpg',
      imageAlt: 'Crisply pressed white and light blue cotton shirts on wooden hangers',
      enabled: true,
      isProposed: true,
      verificationNote: 'Proposed service · Confirm availability & pricing on enquiry',
      enquiryPromptHint: 'e.g., Work shirts, school uniforms, trousers, or formal wear',
    },
    {
      id: 'bedding-and-linen',
      code: 'E',
      title: 'Bedding and Linen',
      description:
        'Enquire about laundry solutions for larger household items such as sheets, pillowcases and other bedding.',
      categoryGroup: 'bedding-bulky',
      icon: 'bedding',
      image: '/src/assets/images/service_bedding_1796891727669.jpg',
      imageAlt: 'Freshly laundered white cotton sheets and pillowcases folded neatly',
      enabled: true,
      isProposed: true,
      verificationNote: 'Proposed service · Confirm availability & pricing on enquiry',
      enquiryPromptHint: 'e.g., Fitted sheets, flat sheets, pillowcases, duvet covers',
    },
    {
      id: 'bulky-items',
      code: 'F',
      title: 'Bulky Items',
      description:
        'Ask about cleaning options for larger laundry items that require special attention.',
      categoryGroup: 'bedding-bulky',
      icon: 'bulky',
      image: '/src/assets/images/service_bedding_1796891727669.jpg',
      imageAlt: 'Fluffy freshly laundered white duvet and bulky household bedding',
      enabled: true,
      isProposed: true,
      verificationNote: 'Proposed service · Confirm availability & pricing on enquiry',
      enquiryPromptHint: 'e.g., Duvets, comforters, blankets, throws, or curtains',
    },
    {
      id: 'general-laundry-enquiries',
      code: 'G',
      title: 'General Laundry Enquiries',
      description:
        'Have a specific laundry requirement? Get in touch and let us know what you need.',
      categoryGroup: 'general',
      icon: 'enquiry',
      enabled: true,
      isProposed: true,
      verificationNote: 'Custom request · Share your needs in the enquiry form',
      enquiryPromptHint: 'Describe your items, frequency, or any special instructions',
    },
  ] as LaundryServiceItem[],

  whyChooseSection: {
    heading: 'WHY MAKE US YOUR LAUNDRY STOP?',
    subtitle:
      'Designed around straightforward, welcoming laundry care for Hunters Retreat and nearby Gqeberha communities.',
    items: [
      {
        id: 'convenience',
        number: '01',
        title: 'Convenience',
        description:
          'Make your laundry routine easier and spend more time on the things that matter.',
        icon: 'clock',
        surfaceTone: 'sky',
      },
      {
        id: 'freshness',
        number: '02',
        title: 'Freshness',
        description: 'Enjoy the feeling of clean, fresh laundry.',
        icon: 'sparkles',
        surfaceTone: 'mint',
      },
      {
        id: 'friendly-service',
        number: '03',
        title: 'Friendly Service',
        description:
          'We aim to make every customer interaction welcoming and straightforward.',
        icon: 'smile',
        surfaceTone: 'light',
      },
      {
        id: 'everyday-solutions',
        number: '04',
        title: 'Everyday Laundry Solutions',
        description:
          'Explore laundry services designed around everyday household needs.',
        icon: 'layers',
        surfaceTone: 'white',
      },
    ] as WhyChooseItem[],
  },

  howItWorksSection: {
    heading: 'YOUR LAUNDRY, MADE SIMPLE',
    subtitle:
      'Four straightforward steps from your initial enquiry to fresh, ready-to-wear laundry.',
    steps: [
      {
        stepNumber: '01',
        label: 'Step 1',
        title: 'Get In Touch',
        description:
          "Contact SOAPS 'N SUDS to enquire about the available laundry services.",
        icon: 'message',
      },
      {
        stepNumber: '02',
        label: 'Step 2',
        title: 'Choose Your Service',
        description: 'Tell us what you need washed, dried, folded or ironed.',
        icon: 'list',
      },
      {
        stepNumber: '03',
        label: 'Step 3',
        title: 'Confirm The Details',
        description:
          'Discuss the pricing, arrangements and any other requirements with the business.',
        icon: 'check',
      },
      {
        stepNumber: '04',
        label: 'Step 4',
        title: 'Enjoy Fresh Laundry',
        description:
          'Enjoy the convenience of having your laundry needs taken care of.',
        icon: 'bag',
      },
    ] as HowItWorksStep[],
  },

  navigation: [
    { label: 'Home', href: '#home' },
    { label: 'About Us', href: '#about' },
    { label: 'Our Services', href: '#services' },
    { label: 'Why Choose Us', href: '#why-choose-us' },
    { label: 'How It Works', href: '#how-it-works' },
    { label: 'Contact', href: '#contact' },
  ],
};
