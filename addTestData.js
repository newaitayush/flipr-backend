const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Project = require('./models/Project');
const Client = require('./models/Client');

dotenv.config();

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('MongoDB Connected');
  } catch (error) {
    console.error('Error:', error);
    process.exit(1);
  }
};

const addTestData = async () => {
  try {
    await connectDB();

    // Clear existing data
    await Project.deleteMany({});
    await Client.deleteMany({});
    console.log('Cleared existing data');

    // Add test projects
    const projects = await Project.create([
      {
        name: 'E-Commerce Website',
        description: 'A full-stack e-commerce platform with payment integration and user authentication.',
        image: 'https://images.unsplash.com/photo-1557821552-17105176677c?w=500'
      },
      {
        name: 'Social Media App',
        description: 'Modern social networking application with real-time messaging and notifications.',
        image: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=500'
      },
      {
        name: 'Portfolio Website',
        description: 'Responsive portfolio website with modern design and smooth animations.',
        image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=500'
      }
    ]);

    // Add test clients
    const clients = await Client.create([
      {
        name: 'John Smith',
        description: 'Working with this team was amazing! They delivered exactly what we needed on time and within budget.',
        designation: 'CEO at TechCorp',
        image: 'https://randomuser.me/api/portraits/men/1.jpg'
      },
      {
        name: 'Sarah Johnson',
        description: 'Outstanding work! The attention to detail and professionalism exceeded our expectations.',
        designation: 'Marketing Director',
        image: 'https://randomuser.me/api/portraits/women/2.jpg'
      },
      {
        name: 'Mike Wilson',
        description: 'Highly recommend! They transformed our vision into reality with incredible skill.',
        designation: 'Product Manager',
        image: 'https://randomuser.me/api/portraits/men/3.jpg'
      }
    ]);

    console.log('✅ Test data added successfully!');
    console.log(`Added ${projects.length} projects`);
    console.log(`Added ${clients.length} clients`);
    
    process.exit(0);
  } catch (error) {
    console.error('Error adding test data:', error);
    process.exit(1);
  }
};

addTestData();