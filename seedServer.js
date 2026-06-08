const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('./models/User');
const Teacher = require('./models/Teacher');
const Director = require('./models/Director');

// Your data
const staffData = {
  teachers: [
    {
      userId: "TCH001",
      name: "Md Safi Prodhan",
      phone: "01712345678",
      email: "ahmed.math@protivacoaching.com",
      profileImage: "https://api.dicebear.com/7.x/avataaars/svg?seed=ahmed",
      subjects: ["Mathematics"],
      qualification: "Honors in Mathematics, NU",
      experience: 12,
      specialization: "SSC Mathematics Expert",
      batches: ["SSC-26"],
      schedule: [
        {
          day: "Saturday",
          time: "9:00 AM - 11:00 AM",
          subject: "Mathematics",
          batch: "SSC-26",
          room: "Room 101"
        },
        {
          day: "Monday",
          time: "2:00 PM - 4:00 PM",
          subject: "Mathematics",
          batch: "SSC-26",
          room: "Room 101"
        },
        {
          day: "Wednesday",
          time: "9:00 AM - 11:00 AM",
          subject: "Mathematics",
          batch: "SSC-26",
          room: "Room 101"
        }
      ],
      rating: 4.9,
      studentsTaught: 850,
      bio: "Specialized in SSC Mathematics for 12+ years. Focus on concept clarity and problem-solving techniques.",
      isActive: true
    },

    {
      userId: "TCH002",
      name: "Al Mubin Sarker",
      phone: "01701906543",
      email: "almubin78@gmail.com",
      profileImage: "https://i.ibb.co/99RN1XPM/me3-removebg-preview.png",
      subjects: ["Physics", "ICT"],
      qualification: "MSc in Physics, NU",
      experience: 20,
      specialization: "Physics & ICT Expert",
      batches: ["SSC-26"],
      schedule: [
        {
          day: "শনিবার",
          time: "03:10 PM - 05:00 PM",
          subject: "Physics",
          batch: "SSC-26",
          room: "Room 101"
        },
        {
          day: "রবিবার",
          time: "03:10 PM - 05:00 PM",
          subject: "Physics",
          batch: "SSC-26",
          room: "Room 101"
        },
        {
          day: "সোমবার",
          time: "03:10 PM - 05:00 PM",
          subject: "Physics",
          batch: "SSC-26",
          room: "Room 101"
        }
      ],
      rating: 4.8,
      studentsTaught: 720,
      bio: "Passionate about making science easy and practical. Tech-savvy teacher focusing on real-world applications.",
      isActive: true
    },

    {
      userId: "TCH003",
      name: "Md Lemon Prodhan",
      phone: "01306663455",
      email: "karim.english@protivacoaching.com",
      profileImage: "https://api.dicebear.com/7.x/avataaars/svg?seed=karim",
      subjects: ["English", "Bangla"],
      qualification: "MA in English, JU",
      experience: 10,
      specialization: "English Language & Literature",
      batches: ["SSC-26"],
      schedule: [
        {
          day: "Saturday",
          time: "11:00 AM - 1:00 PM",
          subject: "English",
          batch: "SSC-26",
          room: "Room 101"
        },
        {
          day: "Monday",
          time: "4:00 PM - 6:00 PM",
          subject: "Bangla",
          batch: "SSC-26",
          room: "Room 101"
        },
        {
          day: "Wednesday",
          time: "11:00 AM - 1:00 PM",
          subject: "English",
          batch: "SSC-26",
          room: "Room 101"
        }
      ],
      rating: 4.7,
      studentsTaught: 950,
      bio: "Dedicated to improving students' language skills with modern teaching techniques.",
      isActive: true
    },

    {
      userId: "TCH004",
      name: "Nahid Hasan",
      phone: '01745855566',
      email: "sakib.ict@protivacoaching.com",
      profileImage: "https://api.dicebear.com/7.x/avataaars/svg?seed=sakib",
      subjects: ["ICT"],
      qualification: "B.A",
      experience: 6,
      specialization: "Computer Fundamentals",
      batches: ["SSC-26"],
      schedule: [
        {
          day: "Sunday",
          time: "2:00 PM - 4:00 PM",
          subject: "ICT",
          batch: "SSC-26",
          room: "Room 101"
        },
        {
          day: "Tuesday",
          time: "10:00 AM - 12:00 PM",
          subject: "ICT",
          batch: "SSC-26",
          room: "Room 101"
        },
        {
          day: "Thursday",
          time: "2:00 PM - 4:00 PM",
          subject: "ICT Practical",
          batch: "SSC-26",
          room: "Computer Lab"
        }
      ],
      rating: 4.6,
      studentsTaught: 680,
      bio: "Tech-savvy teacher focusing on practical ICT skills and digital literacy.",
      isActive: true
    },

    {
      userId: "TCH005",
      name: "Md Abdur Rafiq Mondol",
      phone: "01556789012",
      email: "nusrat.biology@protivacoaching.com",
      profileImage: "https://api.dicebear.com/7.x/avataaars/svg?seed=nusrat",
      subjects: ["Biology"],
      qualification: "BSc in Biology, NU",
      experience: 3,
      specialization: "Life Science",
      batches: ["SSC-26"],
      schedule: [
        {
          day: "Saturday",
          time: "2:00 PM - 4:00 PM",
          subject: "Biology",
          batch: "SSC-26",
          room: "Room 101"
        },
        {
          day: "Monday",
          time: "11:00 AM - 1:00 PM",
          subject: "Biology",
          batch: "SSC-26",
          room: "Room 101"
        },
        {
          day: "Wednesday",
          time: "2:00 PM - 4:00 PM",
          subject: "Biology",
          batch: "SSC-26",
          room: "Biology Lab"
        }
      ],
      rating: 4.7,
      studentsTaught: 590,
      bio: "Enthusiastic biology teacher focused on interactive and real-world learning.",
      isActive: true
    }
  ],

  directors: [
    {
      userId: "DIR001",
      name: "Professor Dr. Rahim Islam",
      phone: "01111111111",
      email: "rahim.islam@protivacoaching.com",
      profileImage: "https://api.dicebear.com/7.x/avataaars/svg?seed=rahim",
      qualification: "PhD in Education",
      experience: 25,
      specialization: "Educational Leadership",
      responsibilities: [
        "Overall Administration",
        "Curriculum Development",
        "Teacher Management",
        "Quality Assurance",
        "Student Affairs"
      ],
      bio: "25+ years of experience in educational leadership. Founder and Director of Protiva Coaching Center.",
      office: "Room 1001, Main Building",
      officeHours: "9:00 AM - 5:00 PM (Sat-Thu)",
      isActive: true
    }
  ]
};



exports.seedDatabase = async function seedDatabase() {
  try {
    // Connect to MongoDB
    await mongoose.connect('mongodb://localhost:27017/protiva-coaching', {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    console.log('Connected seed');

    // Clear existing data
    await User.deleteMany({});
    await Teacher.deleteMany({});
    await Director.deleteMany({});

    console.log('Cleared existing data');

    // Seed Teachers
    for (const teacherData of staffData.teachers) {
      // Create User first
      const hashedPassword = await bcrypt.hash('teacher123', 10);
      
      const user = new User({
        userId: teacherData.userId,
        name: teacherData.name,
        phone: teacherData.phone,
        email: teacherData.email,
        password: hashedPassword,
        role: 'teacher',
        profileImage: teacherData.profileImage,
        isActive: true
      });

      await user.save();

      // Create Teacher profile
      const teacher = new Teacher({
        user: user._id,
        subjects: teacherData.subjects,
        qualification: teacherData.qualification,
        experience: teacherData.experience,
        specialization: teacherData.specialization,
        batches: teacherData.batches,
        schedule: teacherData.schedule,
        rating: teacherData.rating,
        studentsTaught: teacherData.studentsTaught,
        bio: teacherData.bio,
        isActive: true
      });

      await teacher.save();
      
      console.log(`Created teacher: ${teacherData.name}`);
    }

    // Seed Director
    for (const directorData of staffData.directors) {
      // Create User
      const hashedPassword = await bcrypt.hash('director123', 10);
      
      const user = new User({
        userId: directorData.userId,
        name: directorData.name,
        phone: directorData.phone,
        email: directorData.email,
        password: hashedPassword,
        role: 'director',
        profileImage: directorData.profileImage,
        isActive: true
      });

      await user.save();

      // Create Director profile
      const director = new Director({
        user: user._id,
        qualification: directorData.qualification,
        experience: directorData.experience,
        specialization: directorData.specialization,
        responsibilities: directorData.responsibilities,
        bio: directorData.bio,
        office: directorData.office,
        officeHours: directorData.officeHours,
        isActive: true
      });

      await director.save();
      
      console.log(`Created director: ${directorData.name}`);
    }

    console.log('Database seeded successfully!');
    console.log('Login credentials:');
    console.log('Teachers: phone number + teacher123');
    console.log('Director: 01111111111 + director123');

    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
}

