const mongoose = require('mongoose');
const User = require('./models/User');
const Bus = require('./models/Bus');
const Booking = require('./models/Booking');
require('dotenv').config();

// Sample Indian drivers with proper data
const sampleDrivers = [
  {
    name: "Rajesh Kumar Sharma",
    email: "rajesh.sharma@driver.com",
    password: "driver123",
    phone: "9876543210",
    role: "driver"
  },
  {
    name: "Sunil Prasad Gupta",
    email: "sunil.gupta@driver.com", 
    password: "driver123",
    phone: "9876543211",
    role: "driver"
  },
  {
    name: "Amit Singh Chauhan",
    email: "amit.chauhan@driver.com",
    password: "driver123", 
    phone: "9876543212",
    role: "driver"
  },
  {
    name: "Vikash Kumar Yadav",
    email: "vikash.yadav@driver.com",
    password: "driver123",
    phone: "9876543213", 
    role: "driver"
  },
  {
    name: "Ramesh Chandra Mishra",
    email: "ramesh.mishra@driver.com",
    password: "driver123",
    phone: "9876543214",
    role: "driver"
  },
  {
    name: "Deepak Kumar Singh",
    email: "deepak.singh@driver.com",
    password: "driver123",
    phone: "9876543215",
    role: "driver"
  },
  {
    name: "Manoj Kumar Verma",
    email: "manoj.verma@driver.com",
    password: "driver123",
    phone: "9876543216",
    role: "driver"
  },
  {
    name: "Sanjay Kumar Pandey",
    email: "sanjay.pandey@driver.com",
    password: "driver123",
    phone: "9876543217",
    role: "driver"
  }
];

const sampleBuses = [
  // Existing 3
  {
    name: "Luxury Express",
    model: "Volvo B11R",
    capacity: 45,
    pricePerKm: 12.5,
    mileage: 8.5,
    features: ["AC", "Wi-Fi", "GPS", "Reclining Seats"],
    source: "Mumbai",
    destination: "Pune",
    image: "/uploads/default-bus.jpg"
  },
  {
    name: "City Cruiser",
    model: "Tata Ultra",
    capacity: 35,
    pricePerKm: 8.0,
    mileage: 10.2,
    features: ["AC", "USB Charging"],
    source: "Delhi",
    destination: "Agra",
    image: "/uploads/default-bus.jpg"
  },
  {
    name: "Comfort Ride",
    model: "Ashok Leyland",
    capacity: 50,
    pricePerKm: 10.0,
    mileage: 9.0,
    features: ["AC", "Entertainment System", "Wi-Fi"],
    source: "Bangalore",
    destination: "Chennai",
    image: "/uploads/default-bus.jpg"
  },

  // Tamil Nadu routes (22 buses)
  {
    name: "Kongu Express",
    model: "Volvo 9400",
    capacity: 48,
    pricePerKm: 11.0,
    mileage: 8.8,
    features: ["AC", "Wi-Fi", "Reclining Seats"],
    source: "Salem",
    destination: "Erode",
    image: "/uploads/default-bus.jpg"
  },
  {
    name: "Cauvery Travels",
    model: "Ashok Leyland",
    capacity: 55,
    pricePerKm: 9.5,
    mileage: 9.2,
    features: ["AC", "USB Charging"],
    source: "Salem",
    destination: "Namakkal",
    image: "/uploads/default-bus.jpg"
  },
  {
    name: "Green Hills Ride",
    model: "Tata Ultra",
    capacity: 40,
    pricePerKm: 8.5,
    mileage: 10.0,
    features: ["AC", "GPS"],
    source: "Coimbatore",
    destination: "Tiruppur",
    image: "/uploads/default-bus.jpg"
  },
  {
    name: "Western Ghat Express",
    model: "Volvo B9R",
    capacity: 44,
    pricePerKm: 12.0,
    mileage: 8.3,
    features: ["AC", "Wi-Fi", "Reclining Seats"],
    source: "Coimbatore",
    destination: "Erode",
    image: "/uploads/default-bus.jpg"
  },
  {
    name: "Delta Cruiser",
    model: "Ashok Leyland",
    capacity: 50,
    pricePerKm: 9.8,
    mileage: 9.1,
    features: ["AC", "USB Charging", "Entertainment System"],
    source: "Thanjavur",
    destination: "Trichy",
    image: "/uploads/default-bus.jpg"
  },
  {
    name: "Rockfort Travels",
    model: "Volvo B11R",
    capacity: 46,
    pricePerKm: 11.5,
    mileage: 8.6,
    features: ["AC", "Wi-Fi", "GPS"],
    source: "Trichy",
    destination: "Karur",
    image: "/uploads/default-bus.jpg"
  },
  {
    name: "Marina Express",
    model: "Volvo 9400",
    capacity: 52,
    pricePerKm: 13.0,
    mileage: 8.0,
    features: ["AC", "Wi-Fi", "Entertainment System"],
    source: "Chennai",
    destination: "Vellore",
    image: "/uploads/default-bus.jpg"
  },
  {
    name: "Temple City Travels",
    model: "Ashok Leyland",
    capacity: 49,
    pricePerKm: 10.2,
    mileage: 9.3,
    features: ["AC", "USB Charging"],
    source: "Madurai",
    destination: "Dindigul",
    image: "/uploads/default-bus.jpg"
  },
  {
    name: "Pearl City Cruiser",
    model: "Volvo B9R",
    capacity: 47,
    pricePerKm: 12.0,
    mileage: 8.7,
    features: ["AC", "Wi-Fi", "Reclining Seats"],
    source: "Madurai",
    destination: "Thoothukudi",
    image: "/uploads/default-bus.jpg"
  },
  {
    name: "Southern Breeze",
    model: "Tata Ultra",
    capacity: 38,
    pricePerKm: 9.0,
    mileage: 9.9,
    features: ["AC", "USB Charging"],
    source: "Nagercoil",
    destination: "Tirunelveli",
    image: "/uploads/default-bus.jpg"
  },
  {
    name: "Nilgiri Hills Express",
    model: "Volvo B11R",
    capacity: 45,
    pricePerKm: 12.2,
    mileage: 8.4,
    features: ["AC", "Wi-Fi", "Reclining Seats"],
    source: "Ooty",
    destination: "Coimbatore",
    image: "/uploads/default-bus.jpg"
  },
  {
    name: "Kaveri Connect",
    model: "Ashok Leyland",
    capacity: 54,
    pricePerKm: 9.6,
    mileage: 9.0,
    features: ["AC", "USB Charging"],
    source: "Karur",
    destination: "Erode",
    image: "/uploads/default-bus.jpg"
  },
  {
    name: "Vel Murugan Travels",
    model: "Tata Ultra",
    capacity: 42,
    pricePerKm: 8.9,
    mileage: 9.8,
    features: ["AC", "USB Charging", "GPS"],
    source: "Vellore",
    destination: "Krishnagiri",
    image: "/uploads/default-bus.jpg"
  },
  {
    name: "Chola Ride",
    model: "Volvo B9R",
    capacity: 48,
    pricePerKm: 11.8,
    mileage: 8.5,
    features: ["AC", "Wi-Fi", "Entertainment System"],
    source: "Kumbakonam",
    destination: "Thanjavur",
    image: "/uploads/default-bus.jpg"
  },
  {
    name: "Pandian Express",
    model: "Ashok Leyland",
    capacity: 50,
    pricePerKm: 10.0,
    mileage: 9.1,
    features: ["AC", "USB Charging"],
    source: "Madurai",
    destination: "Sivagangai",
    image: "/uploads/default-bus.jpg"
  },
  {
    name: "Seashore Cruiser",
    model: "Volvo 9400",
    capacity: 46,
    pricePerKm: 12.3,
    mileage: 8.4,
    features: ["AC", "Wi-Fi", "GPS"],
    source: "Nagapattinam",
    destination: "Karaikal",
    image: "/uploads/default-bus.jpg"
  },
  {
    name: "Western Express",
    model: "Volvo B11R",
    capacity: 44,
    pricePerKm: 11.7,
    mileage: 8.6,
    features: ["AC", "Wi-Fi", "Reclining Seats"],
    source: "Tiruppur",
    destination: "Erode",
    image: "/uploads/default-bus.jpg"
  },
  {
    name: "Palani Hills Ride",
    model: "Ashok Leyland",
    capacity: 53,
    pricePerKm: 9.4,
    mileage: 9.2,
    features: ["AC", "USB Charging"],
    source: "Dindigul",
    destination: "Palani",
    image: "/uploads/default-bus.jpg"
  },
  {
    name: "Chettinad Cruiser",
    model: "Tata Ultra",
    capacity: 41,
    pricePerKm: 9.1,
    mileage: 9.7,
    features: ["AC", "USB Charging"],
    source: "Karaikudi",
    destination: "Pudukkottai",
    image: "/uploads/default-bus.jpg"
  },
  {
    name: "Sunrise Express",
    model: "Volvo 9400",
    capacity: 49,
    pricePerKm: 12.6,
    mileage: 8.2,
    features: ["AC", "Wi-Fi", "Entertainment System"],
    source: "Chennai",
    destination: "Kanchipuram",
    image: "/uploads/default-bus.jpg"
  },
  {
    name: "East Coast Cruiser",
    model: "Ashok Leyland",
    capacity: 52,
    pricePerKm: 10.3,
    mileage: 9.0,
    features: ["AC", "USB Charging", "GPS"],
    source: "Cuddalore",
    destination: "Pondicherry",
    image: "/uploads/default-bus.jpg"
  }
];


// Sample admin user
const adminUser = {
  name: "admin",
  email: "admin@busrental.com", 
  password: "admin123",
  phone: "9999999999",
  role: "admin"
};

// Sample regular user
const regularUser = {
  name: "user1",
  email: "juser1@gmail.com",
  password: "user123", 
  phone: "8888888888",
  role: "user"
};

async function seedEnhancedData() {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/busrental');
    console.log('Connected to MongoDB');
    
    // Clear existing data
    await User.deleteMany({});
    await Bus.deleteMany({});
    await Booking.deleteMany({});
    console.log('Cleared existing data');
    
    // Insert admin and regular user
    const createdAdmin = await User.create(adminUser);
    const createdUser = await User.create(regularUser);
    console.log('Admin and user created');
    
    // Insert drivers
    const createdDrivers = await User.insertMany(sampleDrivers);
    console.log(`${createdDrivers.length} drivers created`);
    
    // Insert buses
    const createdBuses = await Bus.insertMany(sampleBuses);
    console.log(`${createdBuses.length} buses created`);
    
    // Create sample bookings
    const sampleBookings = [
      {
        user: createdUser._id,
        buses: [createdBuses[0]._id],
        tripDistance: 150,
        totalPrice: 150 * createdBuses[0].pricePerKm,
        tripDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 7 days from now
        status: 'confirmed'
      },
      {
        user: createdUser._id,
        buses: [createdBuses[1]._id, createdBuses[2]._id],
        tripDistance: 200,
        totalPrice: 200 * (createdBuses[1].pricePerKm + createdBuses[2].pricePerKm),
        tripDate: new Date(Date.now() + 10 * 24 * 60 * 60 * 1000), // 10 days from now
        status: 'pending'
      },
      {
        user: createdUser._id,
        buses: [createdBuses[3]._id],
        tripDistance: 75,
        totalPrice: 75 * createdBuses[3].pricePerKm,
        tripDate: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000), // 3 days from now
        status: 'confirmed'
      }
    ];
    
    const createdBookings = await Booking.insertMany(sampleBookings);
    console.log(`${createdBookings.length} sample bookings created`);
    
    // Assign drivers to buses  
    await Bus.findByIdAndUpdate(createdBuses[0]._id, { driver: createdDrivers[0]._id });
    await Bus.findByIdAndUpdate(createdBuses[1]._id, { driver: createdDrivers[1]._id });
    await Bus.findByIdAndUpdate(createdBuses[2]._id, { driver: createdDrivers[2]._id });
    
    // Update drivers with assigned buses
    await User.findByIdAndUpdate(createdDrivers[0]._id, { $push: { assignedBuses: createdBuses[0]._id } });
    await User.findByIdAndUpdate(createdDrivers[1]._id, { $push: { assignedBuses: createdBuses[1]._id } });
    await User.findByIdAndUpdate(createdDrivers[2]._id, { $push: { assignedBuses: createdBuses[2]._id } });
    
    console.log('✅ Enhanced seed data created successfully!');
    console.log('\n📋 Login Credentials:');
    console.log('Admin: admin@busrental.com / admin123');
    console.log('User: john@user.com / user123');
    console.log('Drivers: (any driver email) / driver123');
    
    process.exit(0);
  } catch (error) {
    console.error('Error seeding enhanced data:', error);
    process.exit(1);
  }
}

seedEnhancedData();
