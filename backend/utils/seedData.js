const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Employee = require('../models/Employee');
const User = require('../models/User');
const connectDB = require('../config/db');

dotenv.config();
connectDB();

const importData = async () => {
  try {
    await Employee.deleteMany();
    await User.deleteMany();

    const createdUsers = await User.create([
      {
        name: 'Admin User',
        email: 'admin@example.com',
        password: 'password123',
        role: 'admin'
      }
    ]);

    const employees = [
      {
        name: 'Aman Verma',
        email: 'aman@gmail.com',
        department: 'Development',
        skills: ['React', 'Node.js', 'MongoDB'],
        performanceScore: 85,
        experience: 3
      },
      {
        name: 'Priya Sharma',
        email: 'priya@gmail.com',
        department: 'Engineering',
        skills: ['Python', 'Django', 'PostgreSQL'],
        performanceScore: 92,
        experience: 5
      },
      {
        name: 'Rahul Kumar',
        email: 'rahul@gmail.com',
        department: 'Marketing',
        skills: ['SEO', 'Google Analytics', 'Content Marketing'],
        performanceScore: 78,
        experience: 2
      },
      {
        name: 'Sneha Patel',
        email: 'sneha@gmail.com',
        department: 'Design',
        skills: ['Figma', 'UI/UX', 'Adobe XD'],
        performanceScore: 88,
        experience: 4
      },
      {
        name: 'Vikram Singh',
        email: 'vikram@gmail.com',
        department: 'Development',
        skills: ['Java', 'Spring Boot', 'MySQL'],
        performanceScore: 95,
        experience: 6
      }
    ];

    await Employee.insertMany(employees);

    console.log('Data Imported successfully!');
    process.exit();
  } catch (error) {
    console.error(`Error with data import: ${error.message}`);
    process.exit(1);
  }
};

importData();
