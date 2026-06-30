const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('./models/User');
const File = require('./models/File');

dotenv.config();

const sampleFiles = (userId) => [
  {
    fileName: 'System_Architecture_Specs.pdf',
    fileType: 'pdf',
    fileSize: 4520300, // ~4.3MB
    s3Url: 'https://s3.amazonaws.com/nimbus-bucket/placeholder.pdf',
    s3Key: 'demo-architecture.pdf',
    userId,
  },
  {
    fileName: 'Product_Mockup_V2.png',
    fileType: 'image',
    fileSize: 1204500, // ~1.1MB
    // Using a beautiful abstract image url from unsplash
    s3Url: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=600&auto=format&fit=crop',
    s3Key: 'demo-mockup.png',
    userId,
  },
  {
    fileName: 'Quarterly_Report_2026.docx',
    fileType: 'document',
    fileSize: 34500, // ~34KB
    s3Url: 'https://s3.amazonaws.com/nimbus-bucket/placeholder.docx',
    s3Key: 'demo-report.docx',
    userId,
  },
  {
    fileName: 'Assets_Backup.zip',
    fileType: 'zip',
    fileSize: 84203000, // ~80.3MB
    s3Url: 'https://s3.amazonaws.com/nimbus-bucket/placeholder.zip',
    s3Key: 'demo-backup.zip',
    userId,
  }
];

const seedDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('MongoDB Connected for seeding...');

    // Clear existing data
    await User.deleteMany();
    await File.deleteMany();
    console.log('Cleared existing database records.');

    // Create Test User
    const testUser = await User.create({
      name: 'Jane Doe',
      email: 'jane@example.com',
      password: 'password123',
    });
    console.log(`Created Test User: ${testUser.name} (${testUser.email}) with password 'password123'`);

    // Create Sample Files
    const files = sampleFiles(testUser._id);
    await File.insertMany(files);
    console.log(`Inserted ${files.length} mock files.`);

    console.log('Database seeding complete!');
    process.exit();
  } catch (error) {
    console.error('Seeding Error:', error.message);
    process.exit(1);
  }
};

seedDB();
