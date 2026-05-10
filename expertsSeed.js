const mongoose = require('mongoose');
const Expert = require('../models/Expert');
require('dotenv').config();

const generateSlots = () => {
  const slots = [];
  const times = ['09:00 AM', '10:00 AM', '11:00 AM', '01:00 PM', '02:00 PM', '03:00 PM', '04:00 PM'];
  const today = new Date();
  for (let d = 1; d <= 7; d++) {
    const date = new Date(today);
    date.setDate(today.getDate() + d);
    const dateStr = date.toISOString().split('T')[0];
    for (const time of times) {
      slots.push({ date: dateStr, time, isBooked: false });
    }
  }
  return slots;
};

const experts = [
  { name: 'Dr. Arjun Mehta',  category: 'Technology', experience: 12, rating: 4.8, bio: 'Full-stack engineer and cloud architect with 12 years in enterprise software.', hourlyRate: 150, avatar: 'https://i.pravatar.cc/150?img=1' },
  { name: 'Priya Sharma',     category: 'Finance',    experience: 9,  rating: 4.7, bio: 'Certified financial planner specialising in startup funding and equity.', hourlyRate: 130, avatar: 'https://i.pravatar.cc/150?img=2' },
  { name: 'Dr. Rohan Kapoor', category: 'Health',     experience: 15, rating: 4.9, bio: 'Sports medicine physician helping athletes optimise performance.', hourlyRate: 200, avatar: 'https://i.pravatar.cc/150?img=3' },
  { name: 'Ananya Verma',     category: 'Legal',      experience: 10, rating: 4.6, bio: 'Corporate lawyer focused on IP, contracts, and tech law.', hourlyRate: 180, avatar: 'https://i.pravatar.cc/150?img=4' },
  { name: 'Vikram Singh',     category: 'Marketing',  experience: 8,  rating: 4.5, bio: 'Growth hacker behind 3 successful D2C brands in India.', hourlyRate: 110, avatar: 'https://i.pravatar.cc/150?img=5' },
  { name: 'Neha Joshi',       category: 'Design',     experience: 7,  rating: 4.7, bio: 'UX designer with expertise in mobile-first product design.', hourlyRate: 120, avatar: 'https://i.pravatar.cc/150?img=6' },
  { name: 'Rahul Gupta',      category: 'Business',   experience: 14, rating: 4.8, bio: 'Strategy consultant and ex-McKinsey partner.', hourlyRate: 250, avatar: 'https://i.pravatar.cc/150?img=7' },
  { name: 'Sonia Patel',      category: 'Education',  experience: 11, rating: 4.6, bio: 'Curriculum designer and online learning specialist.', hourlyRate: 90,  avatar: 'https://i.pravatar.cc/150?img=8' },
  { name: 'Aditya Kumar',     category: 'Technology', experience: 6,  rating: 4.4, bio: 'Machine learning engineer specialising in NLP and LLMs.', hourlyRate: 140, avatar: 'https://i.pravatar.cc/150?img=9' },
  { name: 'Kavya Reddy',      category: 'Finance',    experience: 5,  rating: 4.3, bio: 'Investment analyst covering Indian equity markets.', hourlyRate: 100, avatar: 'https://i.pravatar.cc/150?img=10' },
];

(async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Connected to MongoDB');
    await Expert.deleteMany({});
    console.log('Cleared existing experts');
    const withSlots = experts.map((e) => ({ ...e, timeSlots: generateSlots() }));
    await Expert.insertMany(withSlots);
    console.log(`✅ Seeded ${experts.length} experts with time slots`);
    process.exit(0);
  } catch (err) {
    console.error('Seed failed:', err.message);
    process.exit(1);
  }
})();