import mongoose from 'mongoose';

export const connectDB = async () => {
  const uri = process.env.MONGO_URI;
  try {
    if (!uri) throw new Error('MONGO_URI not provided');
    await mongoose.connect(uri);
    console.log('MongoDB connected successfully');
    return;
  } catch (error) {
    console.error('MongoDB connection failed:', error.message);
    // In development, try falling back to an in-memory MongoDB for convenience
    if (process.env.NODE_ENV !== 'production') {
      console.log('Attempting in-memory MongoDB fallback (development only)...');
      try {
        const { MongoMemoryServer } = await import('mongodb-memory-server');
        const mongod = await MongoMemoryServer.create();
        const memUri = mongod.getUri();
        await mongoose.connect(memUri);
        console.log('Connected to in-memory MongoDB for development');
        return;
      } catch (memErr) {
        console.error(
          'In-memory MongoDB fallback failed. Install mongodb-memory-server as a devDependency:',
          memErr.message
        );
        console.error('Run: npm install --save-dev mongodb-memory-server');
      }
    }

    process.exit(1);
  }
};