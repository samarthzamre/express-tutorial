import mongoose from 'mongoose';

export const connectDB = async () => {
  const MONGODB_URI = 'mongodb://localhost:27017/myapp';

  await mongoose.connect(MONGODB_URI);
  console.log('Connected to MongoDB');
};
