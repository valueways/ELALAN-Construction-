import { BusinessData } from './types';

export const ELALAN_DATA: BusinessData = {
  name: "ELALAN Construction Company",
  category: "General Contractor",
  address: "9 Macgregor Rd, Ikoyi, Lagos 106104, Lagos, Nigeria",
  phone: "0815 096 5387",
  whatsapp: "2348150965387", // Formatted for WhatsApp link
  website: "https://elalan.com",
  hours: {
    "Monday": "8:00 AM – 5:00 PM",
    "Tuesday": "8:00 AM – 5:00 PM",
    "Wednesday": "8:00 AM – 5:00 PM",
    "Thursday": "8:00 AM – 5:00 PM",
    "Friday": "8:00 AM – 5:00 PM",
    "Saturday": "Closed",
    "Sunday": "Closed"
  },
  rating: 4.4,
  reviewCount: 324,
  description: "ELALAN Construction Company is a leading General Contractor in Nigeria, specializing in high-quality residential, commercial, and industrial construction projects. With a commitment to excellence and innovation, we deliver world-class infrastructure that shapes the future of Lagos and beyond.",
  services: [
    {
      title: "General Contracting",
      description: "Comprehensive management and execution of large-scale construction projects from inception to completion.",
      icon: "HardHat"
    },
    {
      title: "Civil Engineering",
      description: "Expert design and construction of infrastructure, including roads, bridges, and drainage systems.",
      icon: "Ruler"
    },
    {
      title: "Project Management",
      description: "Professional oversight ensuring projects are delivered on time, within budget, and to the highest standards.",
      icon: "ClipboardCheck"
    },
    {
      title: "Residential Development",
      description: "Crafting luxury homes and high-rise apartments that redefine modern living in urban centers.",
      icon: "Home"
    },
    {
      title: "Commercial Construction",
      description: "Building state-of-the-art office spaces, retail centers, and industrial facilities.",
      icon: "Building2"
    },
    {
      title: "Renovation & Fit-out",
      description: "Transforming existing spaces with high-end finishes and modern structural enhancements.",
      icon: "Paintbrush"
    }
  ],
  photos: [
    "https://images.unsplash.com/photo-1541888946425-d81bb19480c5?auto=format&fit=crop&q=80&w=1000",
    "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&q=80&w=1000",
    "https://images.unsplash.com/photo-1590348697170-71744123b2a3?auto=format&fit=crop&q=80&w=1000",
    "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=1000",
    "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&q=80&w=1000",
    "https://images.unsplash.com/photo-1531834685032-c34bf0d84c77?auto=format&fit=crop&q=80&w=1000"
  ],
  testimonials: [
    {
      name: "Olawale Johnson",
      rating: 5,
      text: "Elalan delivered our corporate headquarters ahead of schedule. Their attention to detail and structural integrity is unmatched in Nigeria.",
      date: "2 months ago"
    },
    {
      name: "Chidi Okoro",
      rating: 4,
      text: "Professional team and excellent project management. They handled the complexities of our high-rise project with ease.",
      date: "5 months ago"
    },
    {
      name: "Amina Bello",
      rating: 5,
      text: "The best construction company in Lagos. Their finishing is world-class and they maintain a very safe site environment.",
      date: "1 month ago"
    }
  ],
  faqs: [
    {
      question: "What types of projects does ELALAN handle?",
      answer: "We handle a wide range of projects including residential high-rises, commercial office buildings, industrial facilities, and civil infrastructure projects."
    },
    {
      question: "Where is ELALAN located?",
      answer: "Our main office is located at 9 Macgregor Rd, Ikoyi, Lagos, Nigeria."
    },
    {
      question: "How can I request a quote for a project?",
      answer: "You can contact us via WhatsApp, phone, or by filling out the contact form on our website. We will schedule a consultation to discuss your project requirements."
    }
  ]
};
