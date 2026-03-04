import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export interface Course {
  id: string;
  title: string;
  description: string;
  price: string;
  duration: string;
  image: string;
  details: string;
  curriculum: string[];
  outcomes: string[];
}

export const COURSES: Course[] = [
  {
    id: 'dispatch',
    title: 'Truck Dispatching Mastery',
    description: 'Learn the high-demand skill of truck dispatching and start your own dispatch house.',
    price: '5000/pkr',
    duration: '3 Weeks',
    image: 'https://images.unsplash.com/photo-1651928977880-ffb2d963b6b4?q=80&w=1174&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    details: 'This comprehensive course covers everything from load boards to broker negotiations. You will learn how to manage a fleet of trucks efficiently from anywhere in the world.',
    curriculum: ['Introduction to Logistics', 'Load Boards & Tools', 'Broker Negotiations', 'Route Optimization', 'Compliance & Documentation'],
    outcomes: ['Start your own dispatch agency', 'Earn $5k+ monthly', 'Work with US/EU markets']
  },
  {
    id: 'it-sales',
    title: 'IT Sales & Business Development',
    description: 'Master the art of selling IT services and software to international clients.',
    price: '5000/pkr',
    duration: '4 Weeks',
    image: 'https://images.unsplash.com/photo-1557804506-669a67965ba0?auto=format&fit=crop&q=80&w=800',
    details: 'Learn how to close high-ticket IT projects. We cover lead generation, proposal writing, and client relationship management.',
    curriculum: ['Lead Gen Strategies', 'Cold Outreach Mastery', 'Proposal Writing', 'Closing Techniques', 'CRM Management'],
    outcomes: ['Work as a high-paid BDM', 'Scale IT agencies', 'Global networking skills']
  },
  {
    id: 'shopify',
    title: 'Shopify Dropshipping Expert',
    description: 'Build a profitable e-commerce business using Shopify and dropshipping.',
    price: '5000/pkr',
    duration: '2 Weeks',
    image: 'https://media.istockphoto.com/id/2205658327/photo/optimization-of-procurement-or-purchasing-product-order-and-service-solution-crm-customer.jpg?s=1024x1024&w=is&k=20&c=cz7dtm3nGtLF9K0mH1xhJs9JSfl1hPNIbeyqNr6WRlo=',
    details: 'From store setup to winning product research. Learn how to run profitable Facebook and TikTok ads.',
    curriculum: ['Store Design', 'Product Research', 'Supplier Management', 'Ad Campaigns', 'Scaling Strategies'],
    outcomes: ['Launch your own store', 'Master digital marketing', 'Passive income stream']
  },
  {
    id: 'it-services',
    title: 'Meta & Google Ads',
    description: 'Create your own Agency of Facebook & Google advertisment',
    price: '3000/pkr',
    duration: '2 Weeks',
    image: 'https://plus.unsplash.com/premium_photo-1661662850226-83c981ed4eba?q=80&w=1332&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    details: 'A deep dive into modern Era of Paid promotions & branding, Where every business is looking for branding.',
    curriculum: ['Digital Advertising Foundations', 'Meta Ads ( FB & Insta )', 'Google Ads Mastery', 'Optimization & Perf Scaling', 'Advanced Strategy & Client Acquisition'],
    outcomes: ['Performance Marketer', 'Freelance/Ads Consultant', 'Business Growth Specialist']
  }
];

export const REVIEWS = [
  { name: 'Ahmed Khan', role: 'Dispatch House Owner', text: 'PrimeGate changed my life. I am now earning 10 Lakh+ monthly.', rating: 5 },
  { name: 'Sara Ali', role: 'IT Sales Specialist', text: 'The best institute for practical skills. Highly recommended!', rating: 5 },
  { name: 'John Doe', role: 'Shopify Entrepreneur', text: 'The support system is amazing. I launched my store in 2 weeks.', rating: 4 },
];

export const CASE_STUDIES = [
  {
    id: 1,
    name: 'Zeeshan Malik',
    story: 'Started with zero knowledge, now own his own dispatch house.',
    earnings: '12 Lakh/month',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400'
  },
  {
    id: 2,
    name: 'Fatima Zahra',
    story: 'Closed $50k worth of IT projects in her first 3 months.',
    earnings: '8 Lakh/month',
    image: 'https://cdn.pixabay.com/photo/2018/11/13/22/01/avatar-3814081_1280.png  '
  },
  {
    id: 3,
    name: 'Usman Ghani',
    story: 'Built a Shopify brand that went viral on TikTok.',
    earnings: '5 Lakh/month',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=400'
  },
  {
    id: 4,
    name: 'Ayesha Khan',
    story: 'Mastered IT Sales and now leads a team of 10 BDMs.',
    earnings: '11 Lakh/month',
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=400'
  },
  {
    id: 5,
    name: 'Bilal Ahmed',
    story: 'Top-rated freelancer on Upwork for Web Development.',
    earnings: '9 Lakh/month',
    image: 'https://cdn.pixabay.com/photo/2016/08/08/09/17/avatar-1577909_1280.png'
  }
];
