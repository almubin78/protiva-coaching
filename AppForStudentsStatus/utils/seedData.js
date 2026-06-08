
const path = require('path');
const fs = require('fs');
const StudentCollectionModel = require('../models/Student');
const testimonialCollectionModel = require('../models/Testimonial');

// Create placeholder images if needed (tiny transparent png)
const createPlaceholderImage = (filePath) => {
  if (!fs.existsSync(filePath)) {
    const buffer = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==', 'base64');
    fs.writeFileSync(filePath, buffer);
  }
};

const seedData = async () => {
  try {
    // Seed students
    const studentCount = await StudentCollectionModel.countDocuments();
    if (studentCount === 0) {
      const sampleStudents = [
        {
          level: 'Level-1 (3 months)',
          gender: 'Male',
          institutionName: 'City High School',
          section: 'Physics',
          fullName: 'Rahul Sharma',
          class: 'Class 11',
          image: '/uploads/sample1.jpg',
          guardianPhone: '9876543210',
          relationWithGuardian: 'Father',
          studentPhone: '9988776655',
          termsAccepted: true
        },
        {
          level: 'Level-2 (4 months)',
          gender: 'Female',
          institutionName: 'St. Mary\'s School',
          section: 'Combine',
          fullName: 'Priya Verma',
          class: 'Class 12',
          image: '/uploads/sample2.jpg',
          guardianPhone: '9876543211',
          relationWithGuardian: 'Mother',
          studentPhone: '9988776644',
          termsAccepted: true
        },
        {
          level: 'Level-3 (3 months)',
          gender: 'Male',
          institutionName: 'Delhi Public School',
          section: 'Physics',
          fullName: 'Amit Kumar',
          class: 'Class 10',
          image: '/uploads/sample3.jpg',
          guardianPhone: '9876543212',
          relationWithGuardian: 'Father',
          studentPhone: '9988776633',
          termsAccepted: true
        }
      ];
      await StudentCollectionModel.insertMany(sampleStudents);
      console.log('Sample students seeded');

      // Create placeholder images
      ['sample1.jpg', 'sample2.jpg', 'sample3.jpg'].forEach(img => {
        createPlaceholderImage(path.join(__dirname, '../uploads', img));
      });
    }

    // Seed testimonials
    const testimonialCount = await testimonialCollectionModel.countDocuments();
    if (testimonialCount === 0) {
      const sampleTestimonials = [
        {
          name: 'Anjali Mehta',
          image: '/uploads/avatar1.jpg',
          quote: 'The physics curriculum transformed my understanding. I went from struggling to top scorer in my class!'
        },
        {
          name: 'Rajesh Gupta',
          image: '/uploads/avatar2.jpg',
          quote: 'Best decision I made for my JEE preparation. The roadmap kept me on track and motivated.'
        },
        {
          name: 'Sneha Patel',
          image: '/uploads/avatar3.jpg',
          quote: 'Small batch sizes and personalized attention helped me grasp difficult concepts easily.'
        }
      ];
      await testimonialCollectionModel.insertMany(sampleTestimonials);
      console.log('Sample testimonials seeded');

      // Create placeholder avatars
      ['avatar1.jpg', 'avatar2.jpg', 'avatar3.jpg'].forEach(img => {
        createPlaceholderImage(path.join(__dirname, '../uploads', img));
      });
    }
  } catch (err) {
    console.error('Seeding error:', err);
  }
};

module.exports = seedData;