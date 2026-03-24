export interface BusinessData {
  name: string;
  category: string;
  address: string;
  phone: string;
  whatsapp: string;
  website: string;
  hours: { [key: string]: string };
  rating: number;
  reviewCount: number;
  description: string;
  services: Service[];
  photos: string[];
  testimonials: Testimonial[];
  faqs: FAQ[];
}

export interface Service {
  title: string;
  description: string;
  icon: string;
}

export interface Testimonial {
  name: string;
  rating: number;
  text: string;
  date: string;
}

export interface FAQ {
  question: string;
  answer: string;
}
