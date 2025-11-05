const mongoose = require('mongoose');
const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('mongoDB 연결 완료');
    console.log(`연결된 데이터 베이스 ${mongoose.connection.name} `);
    return true;
  } catch (error) {
    console.error('mongoDB 연결 실패', error);
    return false;
  }
};

mongoose.connection.on('connected', () => {
  console.log('Mongoose connected to DB');
});

mongoose.connection.on('disconnected', () => {
  console.log('Mongoose disconnected from DB');
});

mongoose.connection.on('error', (error) => {
  console.error('Mongoose connection error:', error);
});

const testConnection = async () => {
  try {
    if (mongoose.connection.readyState === 1) {
      console.log('MongoDB is already connected');
      return true;
    }
    return await connectDB();
  } catch (error) {
    console.error('Error testing MongoDB connection:', error);
    return false;
  }
};

module.exports = {
  connectDB,
  testConnection,
};
