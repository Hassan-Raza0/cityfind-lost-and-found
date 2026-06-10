const mongoose = require('mongoose');
const dotenv = require('dotenv');
dotenv.config();

mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/cityfind');

const Item = require('./models/Item');

const sampleItems = [
  {
    type: 'lost',
    title: 'Black Samsung Galaxy S23',
    description: 'Lost my Samsung Galaxy S23 near the bus stop. Black color, cracked screen protector on the top-right corner. Phone has a black silicone case with a small keychain attached.',
    category: 'Electronics',
    location: { area: 'Saddar', city: 'Karachi', landmark: 'Near City Station bus stop' },
    date: new Date('2025-01-10'),
    contactName: 'Ahmed Khan',
    contactEmail: 'ahmed@example.com',
    contactPhone: '+92 300 1234567',
    reward: 'PKR 5,000',
    status: 'active',
  },
  {
    type: 'found',
    title: 'Set of Car Keys (Toyota)',
    description: 'Found a set of car keys near the main gate of Jinnah Hospital. Toyota remote key with two regular house keys on a blue lanyard.',
    category: 'Keys',
    location: { area: 'Karimi', city: 'Karachi', landmark: 'Jinnah Hospital main gate' },
    date: new Date('2025-01-12'),
    contactName: 'Sara Ahmed',
    contactEmail: 'sara@example.com',
    contactPhone: '+92 321 9876543',
    status: 'active',
  },
  {
    type: 'lost',
    title: 'Brown Leather Wallet',
    description: 'Lost my brown leather wallet containing CNIC, debit card, and approximately PKR 3,000 cash. Wallet has a small initials embossing "F.A." on the inside.',
    category: 'Wallet & Cards',
    location: { area: 'DHA Phase 5', city: 'Karachi', landmark: 'Near Dolmen Mall' },
    date: new Date('2025-01-13'),
    contactName: 'Farhan Ali',
    contactEmail: 'farhan@example.com',
    contactPhone: '+92 333 5554444',
    reward: 'PKR 2,000',
    status: 'active',
  },
  {
    type: 'found',
    title: 'Ladies Handbag (Black)',
    description: 'Found a black ladies handbag on the Metro Bus. Contains some documents and personal items. No cash found. Owner may collect after verification.',
    category: 'Bags',
    location: { area: 'Gulshan-e-Iqbal', city: 'Karachi', landmark: 'Metro Bus Stop Track 12' },
    date: new Date('2025-01-14'),
    contactName: 'Naseem Akhtar',
    contactEmail: 'naseem@example.com',
    contactPhone: '+92 345 7778888',
    status: 'active',
  },
  {
    type: 'lost',
    title: 'iPhone 15 Pro (Space Black)',
    description: 'Lost my iPhone 15 Pro Space Black. Has a clear MagSafe case. Lock screen wallpaper is a photo of a golden retriever. IMEI: 352xxx.',
    category: 'Electronics',
    location: { area: 'Gulberg III', city: 'Lahore', landmark: 'MM Alam Road food street area' },
    date: new Date('2025-01-11'),
    contactName: 'Zainab Mirza',
    contactEmail: 'zainab@example.com',
    contactPhone: '+92 311 2223333',
    reward: 'PKR 10,000',
    status: 'active',
  },
  {
    type: 'found',
    title: 'National ID Card',
    description: 'Found a CNIC near Liberty Market. Owner name visible on the card. Please contact with your full name to verify and collect.',
    category: 'Documents',
    location: { area: 'Liberty Market', city: 'Lahore', landmark: 'Liberty Chowk' },
    date: new Date('2025-01-15'),
    contactName: 'Bilal Hussain',
    contactEmail: 'bilal@example.com',
    contactPhone: '+92 322 4445555',
    status: 'active',
  },
  {
    type: 'lost',
    title: 'Gold Ring with Diamond (Wedding Band)',
    description: 'Lost my wedding ring near the swimming pool area. Gold band with a small diamond setting. Has an engraving "S&R 2019" on the inside.',
    category: 'Jewelry',
    location: { area: 'F-7', city: 'Islamabad', landmark: 'Islamabad Club sports complex' },
    date: new Date('2025-01-09'),
    contactName: 'Samina Raza',
    contactEmail: 'samina@example.com',
    contactPhone: '+92 300 9990001',
    reward: 'PKR 20,000',
    status: 'active',
  },
  {
    type: 'found',
    title: 'Small Dog (White Pomeranian)',
    description: 'Found a small white Pomeranian dog wandering alone near the park. Very friendly and well-groomed, appears to be a pet. Has a red collar but no tags.',
    category: 'Pets',
    location: { area: 'F-10', city: 'Islamabad', landmark: 'F-10 Markaz Park' },
    date: new Date('2025-01-15'),
    contactName: 'Tariq Mehmood',
    contactEmail: 'tariq@example.com',
    contactPhone: '+92 344 1112222',
    status: 'active',
  },
];

const seed = async () => {
  try {
    await Item.deleteMany({});
    console.log('🗑️  Cleared existing items');
    const created = await Item.insertMany(sampleItems);
    console.log(`✅ Seeded ${created.length} sample items successfully`);
    console.log('\n📋 Reference IDs:');
    created.forEach(item => console.log(`  ${item.type.toUpperCase()} — ${item.title}: ${item.referenceId}`));
  } catch (err) {
    console.error('❌ Seed error:', err.message);
  } finally {
    mongoose.disconnect();
  }
};

seed();
