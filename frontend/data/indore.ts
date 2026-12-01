import type {
  AssociatedCompany,
  CategoryItem,
  FaqItem,
  HostelListing,
  LocalityInfo,
  TeamMember,
} from "@/lib/types";

export const INDORE_LOCALITIES: LocalityInfo[] = [
  {
    name: "Vijay Nagar",
    slug: "vijay-nagar",
    shortDescription:
      "Commercial and residential hub with modern hostels, PGs, cafes, and BRTS connectivity.",
    image: "/av-hostel-hero-background-4k.png",
    imageAlt: "Student hostel accommodation near Vijay Nagar in Indore",
    isPriority: true,
    overview:
      "Vijay Nagar is one of Indore's most sought-after residential and commercial neighborhoods, offering a wide mix of boys' hostels, girls' hostels, and furnished PG accommodations.",
    suitability:
      "Ideal for college students, management aspirants, and working professionals seeking modern amenities and active city life.",
    institutions: ["Prestige Institute of Management and Research", "C21 Mall", "Bombay Hospital"],
    transport:
      "Well connected via the Indore BRTS corridor, city buses, and major arterial roads linking AB Road and MR 10.",
    facilities:
      "Surrounded by C21 Mall, Malhar Mega Mall, hospitals, coworking spaces, tiffin services, and grocery stores.",
    categories: ["Boys' Hostels", "Girls' Hostels", "Working Professionals' PG", "Furnished Co-living"],
  },
  {
    name: "Bhawarkuan (Bhawar Kuan)",
    slug: "bhawarkuan",
    shortDescription:
      "Indore's primary student and coaching hub with budget-friendly hostels and mess facilities.",
    image: "/av-hostel-hero-background-4k.png",
    imageAlt: "Student hostel and PG accommodation near Bhawarkuan in Indore",
    isPriority: true,
    overview:
      "Bhawarkuan (also spelled Bhawar Kuan) is widely known as the heart of Indore's student and competitive exam preparation ecosystem.",
    suitability:
      "Best suited for university students, competitive exam aspirants, and budget-conscious learners looking for walkable access to coaching centers.",
    institutions: ["Devi Ahilya Vishwavidyalaya (DAVV)", "Holkar Science College", "IET DAVV"],
    transport:
      "Direct access to BRTS bus stops, auto-rickshaws, and ring road connectivity across central and southern Indore.",
    facilities:
      "Dense network of libraries, study halls, affordable tiffin centers, stationery shops, and medical stores.",
    categories: ["Student Hostels", "Boys' Hostels", "Girls' Hostels", "Hostels with Food"],
  },
  {
    name: "Geeta Bhawan",
    slug: "geeta-bhawan",
    shortDescription:
      "Central Indore locality popular for quiet residential PGs and easy access to major colleges.",
    image: "/av-hostel-hero-background-4k.png",
    imageAlt: "Paying guest accommodation in Geeta Bhawan Indore",
    isPriority: true,
    overview:
      "Geeta Bhawan offers a balanced, centrally located environment combining peaceful residential lanes with quick access to Indore's academic and commercial centers.",
    suitability:
      "Preferred by university students, medical and engineering aspirants, and working professionals who want a central address.",
    institutions: ["SGSITS", "Devi Ahilya Vishwavidyalaya (DAVV)", "Holkar Science College"],
    transport:
      "Conveniently positioned near AB Road and MG Road with frequent city buses and BRTS access.",
    facilities:
      "Close to hospitals, bookstores, supermarkets, parks, and dining options.",
    categories: ["Girls' Hostels", "Boys' Hostels", "Single Occupancy", "PG Accommodations"],
  },
  {
    name: "Palasia",
    slug: "palasia",
    shortDescription:
      "Well-connected central neighborhood offering premium PGs and working-professional stays.",
    image: "/av-hostel-hero-background-4k.png",
    imageAlt: "PG and hostel rooms in Palasia Indore",
    isPriority: true,
    overview:
      "Palasia (New Palasia and Old Palasia) is a prominent central Indore locality known for clean streets, established residential blocks, and strong urban convenience.",
    suitability:
      "Great for working professionals, postgraduate students, and anyone prioritizing central connectivity.",
    institutions: ["SGSITS", "Rajwada"],
    transport:
      "Located along the BRTS and MG Road corridors with seamless transit toward Vijay Nagar and Bhawarkuan.",
    facilities:
      "Access to cafes, clinics, banks, fitness centers, and retail markets.",
    categories: ["Working Professionals", "Furnished PGs", "Girls' Hostels", "Single Rooms"],
  },
  {
    name: "Rau",
    slug: "rau",
    shortDescription:
      "Growing educational corridor on AB Road serving university campuses with affordable stays.",
    image: "/av-hostel-hero-background-4k.png",
    imageAlt: "Student hostels in Rau Indore",
    isPriority: true,
    overview:
      "Rau is a rapidly developing residential zone on the southern edge of Indore, home to several major university campuses and calm student housing.",
    suitability:
      "Ideal for engineering, management, and university students enrolled along the Rau–Pithampur and AB Road belt.",
    institutions: ["IPS Academy", "Medicaps University", "IET DAVV"],
    transport:
      "Connected via AB Road, Rau Circle, and regular campus shuttles and city buses.",
    facilities:
      "Local markets, mess facilities, pharmacies, and daily-needs stores tailored to student life.",
    categories: ["Student Hostels", "Boys' Hostels", "Girls' Hostels", "Budget Accommodation"],
  },
  {
    name: "Navlakha",
    slug: "navlakha",
    shortDescription:
      "Accessible transit-friendly area near bus stands, colleges, and affordable student PGs.",
    image: "/av-hostel-hero-background-4k.png",
    imageAlt: "Hostel rooms near Navlakha Indore",
    isPriority: true,
    overview:
      "Navlakha is a practical, well-connected locality linking central Indore with southern student hubs and intercity transit.",
    suitability:
      "Suitable for students commuting across Indore and newcomers looking for accessible, reasonably priced hostels.",
    institutions: ["Holkar Science College", "Devi Ahilya Vishwavidyalaya (DAVV)"],
    transport:
      "Major bus stand hub with BRTS and ring road access.",
    facilities:
      "Affordable eateries, grocery markets, medical clinics, and coaching centers nearby.",
    categories: ["Budget Hostels", "Boys' Hostels", "Double Sharing", "PG Accommodations"],
  },
  {
    name: "Bengali Square",
    slug: "bengali-square",
    shortDescription:
      "Eastern Indore residential hub with spacious PGs and direct Ring Road connectivity.",
    image: "/av-hostel-hero-background-4k.png",
    imageAlt: "PG accommodation near Bengali Square Indore",
    isPriority: true,
    overview:
      "Bengali Square sits along Indore's Eastern Ring Road, offering quieter residential pockets and modern apartment-style PGs.",
    suitability:
      "Well suited for working professionals and students commuting toward Vijay Nagar, Palasia, or Kanadia Road.",
    institutions: ["Prestige Institute of Management and Research", "Bombay Hospital"],
    transport:
      "Direct Ring Road and Kanadia Road connectivity with city bus and auto routes.",
    facilities:
      "Supermarkets, clinics, gyms, and family-run tiffin services.",
    categories: ["PG Accommodations", "Working Professionals", "Furnished Rooms"],
  },
  {
    name: "Scheme No. 54",
    slug: "scheme-no-54",
    shortDescription:
      "Planned residential blocks near Vijay Nagar with clean, quiet hostel and PG options.",
    image: "/av-hostel-hero-background-4k.png",
    imageAlt: "Hostels in Scheme No. 54 Indore",
  },
  {
    name: "Scheme No. 78",
    slug: "scheme-no-78",
    shortDescription:
      "Peaceful planned neighborhood adjacent to Vijay Nagar and MR 10.",
    image: "/av-hostel-hero-background-4k.png",
    imageAlt: "PGs in Scheme No. 78 Indore",
  },
  {
    name: "Scheme No. 140",
    slug: "scheme-no-140",
    shortDescription:
      "Modern, spacious residential area along Bypass Road with newer PG buildings.",
    image: "/av-hostel-hero-background-4k.png",
    imageAlt: "Accommodation in Scheme No. 140 Indore",
  },
  {
    name: "LIG Square",
    slug: "lig-square",
    shortDescription:
      "Central-east transit junction connecting Vijay Nagar, Palasia, and Patnipura.",
    image: "/av-hostel-hero-background-4k.png",
    imageAlt: "Hostels near LIG Square Indore",
  },
  {
    name: "Nipania",
    slug: "nipania",
    shortDescription:
      "Emerging residential pocket near Bombay Hospital and Vijay Nagar with modern PGs.",
    image: "/av-hostel-hero-background-4k.png",
    imageAlt: "PG accommodation in Nipania Indore",
    isPriority: true,
    overview:
      "Nipania has grown into a preferred residential neighborhood near Bombay Hospital and the Ring Road, featuring newer PG buildings and co-living spaces.",
    suitability:
      "Ideal for working professionals, healthcare staff, and students who prefer newer construction and quieter streets.",
    institutions: ["Bombay Hospital", "C21 Mall"],
    transport:
      "Easy access to Ring Road, MR 10, and Vijay Nagar transit corridors.",
    facilities:
      "Modern cafes, supermarkets, pharmacies, and fitness centers.",
    categories: ["Co-living", "Working Professionals", "Furnished PGs", "Girls' Hostels"],
  },
  {
    name: "Sudama Nagar",
    slug: "sudama-nagar",
    shortDescription:
      "Established western Indore neighborhood with calm residential PGs and family stays.",
    image: "/av-hostel-hero-background-4k.png",
    imageAlt: "Hostels in Sudama Nagar Indore",
  },
  {
    name: "Rajendra Nagar",
    slug: "rajendra-nagar",
    shortDescription:
      "Well-connected southern locality near AB Road, Rau, and railway access.",
    image: "/av-hostel-hero-background-4k.png",
    imageAlt: "PGs in Rajendra Nagar Indore",
  },
  {
    name: "MR 10",
    slug: "mr-10",
    shortDescription:
      "Fast-growing northern corridor linking Vijay Nagar to Super Corridor.",
    image: "/av-hostel-hero-background-4k.png",
    imageAlt: "Hostels near MR 10 Indore",
  },
  {
    name: "AB Road",
    slug: "ab-road",
    shortDescription:
      "Indore's central spine connecting major universities, coaching hubs, and commercial zones.",
    image: "/av-hostel-hero-background-4k.png",
    imageAlt: "Hostels along AB Road Indore",
    isPriority: true,
    overview:
      "AB Road (Agra–Bombay Road) is Indore's primary north–south artery, connecting Vijay Nagar, Palasia, Geeta Bhawan, Bhawarkuan, and Rau.",
    suitability:
      "Convenient for students and professionals who want direct BRTS access to any part of the city.",
    institutions: [
      "Devi Ahilya Vishwavidyalaya (DAVV)",
      "SGSITS",
      "IPS Academy",
      "Medicaps University",
    ],
    transport:
      "Served directly by the Indore BRTS dedicated bus corridor and city transit.",
    facilities:
      "Malls, hospitals, colleges, coaching institutes, and dining hubs along the entire stretch.",
    categories: ["Boys' Hostels", "Girls' Hostels", "PG Accommodations", "Student Hostels"],
  },
  {
    name: "Super Corridor",
    slug: "super-corridor",
    shortDescription:
      "Indore's IT and university belt offering modern stays near tech parks and campuses.",
    image: "/av-hostel-hero-background-4k.png",
    imageAlt: "PGs near Super Corridor Indore",
    isPriority: true,
    overview:
      "Super Corridor is Indore's rapidly expanding IT, education, and airport corridor, attracting tech professionals and university students.",
    suitability:
      "Best for IT professionals, Symbiosis/NMIMS/Renaissance students, and newcomers working in the corridor.",
    institutions: ["Renaissance University"],
    transport:
      "Wide multi-lane road connecting to MR 10, Vijay Nagar, and Devi Ahilyabai Holkar Airport.",
    facilities:
      "Developing retail plazas, campus canteens, and residential townships.",
    categories: ["Working Professionals", "Co-living", "Student Hostels", "Furnished Rooms"],
  },
  {
    name: "Kanadia Road",
    slug: "kanadia-road",
    shortDescription:
      "Quiet eastern residential stretch near Bengali Square with affordable PG rooms.",
    image: "/av-hostel-hero-background-4k.png",
    imageAlt: "Hostels on Kanadia Road Indore",
  },
];

export const PRIORITY_LOCALITIES = INDORE_LOCALITIES.filter((loc) => loc.isPriority);

export const ACCOMMODATION_CATEGORIES: CategoryItem[] = [
  {
    title: "Boys' Hostels",
    slug: "boys-hostels",
    description: "Dedicated boys' hostels across student and commercial hubs in Indore.",
    filterParams: "gender=Boys",
  },
  {
    title: "Girls' Hostels",
    slug: "girls-hostels",
    description: "Safe, well-managed girls' hostels with security and essential facilities.",
    filterParams: "gender=Girls",
  },
  {
    title: "Student Hostels",
    slug: "student-hostels",
    description: "Study-friendly hostels near DAVV, SGSITS, coaching centers, and colleges.",
    filterParams: "roomType=Double",
  },
  {
    title: "Working Professionals",
    slug: "working-professionals",
    description: "Peaceful, well-connected stays near Vijay Nagar, Palasia, and Super Corridor.",
    filterParams: "roomType=Single",
  },
  {
    title: "PG Accommodations",
    slug: "pg-accommodations",
    description: "Flexible paying guest rooms with homely meals and monthly rentals.",
    filterParams: "roomType=PG",
  },
  {
    title: "Single Occupancy",
    slug: "single-occupancy",
    description: "Private single rooms for focused study or remote work.",
    filterParams: "roomType=Single",
  },
  {
    title: "Double Sharing",
    slug: "double-sharing",
    description: "Balanced twin-sharing rooms combining affordability and comfort.",
    filterParams: "roomType=Double",
  },
  {
    title: "Triple Sharing",
    slug: "triple-sharing",
    description: "Budget-friendly three-bed rooms ideal for college students.",
    filterParams: "roomType=Triple",
  },
  {
    title: "Furnished Accommodation",
    slug: "furnished-accommodation",
    description: "Move-in ready rooms with bed, wardrobe, study table, and chair.",
    filterParams: "furnished=true",
  },
  {
    title: "Hostels with Food",
    slug: "hostels-with-food",
    description: "Accommodations offering daily mess meals and hygienic dining.",
    filterParams: "food=true",
  },
  {
    title: "Budget Accommodation",
    slug: "budget-accommodation",
    description: "Affordable monthly stays under ₹7,000 across Indore.",
    filterParams: "maxBudget=7000",
  },
];

export const DEMO_HOSTELS: HostelListing[] = [
  {
    id: "demo-1",
    name: "Demo Stay — Vijay Nagar Residency",
    slug: "demo-vijay-nagar-residency",
    locality: "Vijay Nagar",
    localitySlug: "vijay-nagar",
    monthlyRent: 8500,
    category: "Girls",
    roomTypes: ["Single", "Double"],
    amenities: ["Wi-Fi", "Food Included", "AC", "Security", "Laundry"],
    furnished: true,
    wifi: true,
    foodIncluded: true,
    ac: true,
    laundry: true,
    parking: true,
    security: true,
    availabilityStatus: "Enquiry Open",
    image: "/av-hostel-hero-background-4k.png",
    imageAlt: "Demonstration girls hostel room in Vijay Nagar Indore",
    description:
      "Demonstration listing showcasing how verified girls' hostels in Vijay Nagar will appear on AskEase with transparent pricing and amenities.",
    nearbyLandmark: "C21 Mall & BRTS Corridor",
    isDemo: true,
    createdAt: "2026-11-20",
  },
  {
    id: "demo-2",
    name: "Demo Stay — Bhawarkuan Scholars Hub",
    slug: "demo-bhawarkuan-scholars-hub",
    locality: "Bhawarkuan (Bhawar Kuan)",
    localitySlug: "bhawarkuan",
    monthlyRent: 5800,
    category: "Boys",
    roomTypes: ["Double", "Triple"],
    amenities: ["Wi-Fi", "Food Included", "Security", "Parking"],
    furnished: true,
    wifi: true,
    foodIncluded: true,
    ac: false,
    laundry: false,
    parking: true,
    security: true,
    availabilityStatus: "Enquiry Open",
    image: "/av-hostel-hero-background-4k.png",
    imageAlt: "Demonstration boys hostel in Bhawarkuan Indore",
    description:
      "Demonstration listing illustrating budget-friendly student hostel options near Bhawarkuan coaching centers and DAVV.",
    nearbyLandmark: "DAVV & Holkar Science College",
    isDemo: true,
    createdAt: "2026-11-22",
  },
  {
    id: "demo-3",
    name: "Demo Stay — Palasia Executive PG",
    slug: "demo-palasia-executive-pg",
    locality: "Palasia",
    localitySlug: "palasia",
    monthlyRent: 10500,
    category: "Co-living",
    roomTypes: ["Single", "PG"],
    amenities: ["Wi-Fi", "AC", "Laundry", "Parking", "Security"],
    furnished: true,
    wifi: true,
    foodIncluded: false,
    ac: true,
    laundry: true,
    parking: true,
    security: true,
    availabilityStatus: "Enquiry Open",
    image: "/av-hostel-hero-background-4k.png",
    imageAlt: "Demonstration co-living PG in Palasia Indore",
    description:
      "Demonstration listing representing furnished single-occupancy PG rooms in Palasia for working professionals.",
    nearbyLandmark: "Palasia Square & BRTS",
    isDemo: true,
    createdAt: "2026-11-24",
  },
  {
    id: "demo-4",
    name: "Demo Stay — Geeta Bhawan Campus Nest",
    slug: "demo-geeta-bhawan-campus-nest",
    locality: "Geeta Bhawan",
    localitySlug: "geeta-bhawan",
    monthlyRent: 7200,
    category: "Girls",
    roomTypes: ["Double", "PG"],
    amenities: ["Wi-Fi", "Food Included", "Security", "Laundry"],
    furnished: true,
    wifi: true,
    foodIncluded: true,
    ac: false,
    laundry: true,
    parking: false,
    security: true,
    availabilityStatus: "Enquiry Open",
    image: "/av-hostel-hero-background-4k.png",
    imageAlt: "Demonstration girls PG in Geeta Bhawan Indore",
    description:
      "Demonstration listing showing central Geeta Bhawan PG accommodations with meals and study-friendly surroundings.",
    nearbyLandmark: "SGSITS & Geeta Bhawan Square",
    isDemo: true,
    createdAt: "2026-11-25",
  },
  {
    id: "demo-5",
    name: "Demo Stay — Rau University Quarters",
    slug: "demo-rau-university-quarters",
    locality: "Rau",
    localitySlug: "rau",
    monthlyRent: 5200,
    category: "Boys",
    roomTypes: ["Double", "Triple"],
    amenities: ["Wi-Fi", "Food Included", "Parking", "Security"],
    furnished: true,
    wifi: true,
    foodIncluded: true,
    ac: false,
    laundry: false,
    parking: true,
    security: true,
    availabilityStatus: "Enquiry Open",
    image: "/av-hostel-hero-background-4k.png",
    imageAlt: "Demonstration student hostel in Rau Indore",
    description:
      "Demonstration listing for affordable student hostels serving universities along the Rau–AB Road corridor.",
    nearbyLandmark: "IPS Academy & Medicaps University",
    isDemo: true,
    createdAt: "2026-11-26",
  },
  {
    id: "demo-6",
    name: "Demo Stay — Super Corridor Tech Stay",
    slug: "demo-super-corridor-tech-stay",
    locality: "Super Corridor",
    localitySlug: "super-corridor",
    monthlyRent: 9000,
    category: "Co-living",
    roomTypes: ["Single", "Double", "PG"],
    amenities: ["Wi-Fi", "AC", "Parking", "Security", "Laundry"],
    furnished: true,
    wifi: true,
    foodIncluded: false,
    ac: true,
    laundry: true,
    parking: true,
    security: true,
    availabilityStatus: "Enquiry Open",
    image: "/av-hostel-hero-background-4k.png",
    imageAlt: "Demonstration PG near Super Corridor Indore",
    description:
      "Demonstration listing for modern furnished stays near Super Corridor IT parks and university campuses.",
    nearbyLandmark: "Renaissance University & MR 10",
    isDemo: true,
    createdAt: "2026-11-28",
  },
];

export const HOME_FAQS: FaqItem[] = [
  {
    question: "How can I find a hostel in Indore?",
    answer:
      "Use the AskEase search bar on the home page or visit the Explore Hostels page. Select your preferred Indore locality, monthly budget, gender preference, and room type to view matching accommodations.",
  },
  {
    question: "Which areas in Indore are suitable for students?",
    answer:
      "Bhawarkuan (Bhawar Kuan), Vijay Nagar, Geeta Bhawan, Palasia, Navlakha, and Rau are among the most popular areas for students due to their proximity to DAVV, SGSITS, coaching institutes, and BRTS transit.",
  },
  {
    question: "How can I find a girls' hostel in Vijay Nagar?",
    answer:
      "On the Explore Hostels page, select 'Vijay Nagar' as your location and 'Girls' under gender preference. You can also filter for food, Wi-Fi, and security facilities.",
  },
  {
    question: "Are PG accommodations available near Bhawarkuan?",
    answer:
      "Yes, Bhawarkuan has a wide range of paying guest (PG) accommodations and student hostels, many offering twin or triple sharing rooms with mess facilities.",
  },
  {
    question: "How can I compare hostel prices in Indore?",
    answer:
      "You can filter listings by minimum and maximum monthly budget, sort by Price: Low to High or High to Low, and shortlist multiple hostels to compare amenities side by side.",
  },
  {
    question: "What should I check before selecting a hostel?",
    answer:
      "Check monthly rent inclusions (electricity, food, Wi-Fi), security arrangements, room sharing type, water availability, distance to your college or workplace, and notice-period terms.",
  },
  {
    question: "Can I search for hostels with food and Wi-Fi?",
    answer:
      "Yes. Use the 'Food Included' and 'Wi-Fi' amenity filters on the Explore Hostels page to narrow down accommodations that provide daily meals and internet access.",
  },
  {
    question: "How do I contact a hostel through AskEase?",
    answer:
      "Open any hostel listing to view its details and submit an enquiry, or reach out through our Contact page or WhatsApp support for assistance.",
  },
  {
    question: "Is AskEase available outside Indore?",
    answer:
      "AskEase is currently focused exclusively on Indore, Madhya Pradesh, ahead of our consumer launch on 12 December 2026, so we can deliver deep local coverage.",
  },
];

export const CORE_TEAM: TeamMember[] = [
  {
    name: "Hritik Jaiswal",
    role: "Core Team Member (Role Placeholder)",
    bio: "Profile details and verified designation will be updated prior to the 12 December 2026 launch.",
    isPlaceholder: true,
  },
  {
    name: "Vedansh Shrivastava",
    role: "Core Team Member (Role Placeholder)",
    bio: "Profile details and verified designation will be updated prior to the 12 December 2026 launch.",
    isPlaceholder: true,
  },
  {
    name: "Abhishek Meena",
    role: "Core Team Member (Role Placeholder)",
    bio: "Profile details and verified designation will be updated prior to the 12 December 2026 launch.",
    isPlaceholder: true,
  },
  {
    name: "Suraj Sharma",
    role: "Core Team Member (Role Placeholder)",
    bio: "Profile details and verified designation will be updated prior to the 12 December 2026 launch.",
    isPlaceholder: true,
  },
];

export const ASSOCIATED_COMPANIES: AssociatedCompany[] = [
  {
    name: "VyorAI",
    url: "https://vyorai.com",
    badge: "Technology Partner",
    description:
      "Collaborative technology partner supporting AskEase's digital product and platform capabilities.",
  },
  {
    name: "AV Technologies (Adhritverse Technologies)",
    url: "https://adhritverse.in",
    badge: "Engineering Partner",
    description:
      "Engineering and software partner contributing to AskEase's web architecture and product development.",
  },
  {
    name: "Reality Dreams",
    badge: "Real Estate & Accommodation Partner",
    description:
      "Collaborative partner bringing local real estate and accommodation domain perspective in Indore. Official website link will be added once confirmed.",
  },
];
