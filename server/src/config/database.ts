import mongoose from 'mongoose';

async function connectDatabase(): Promise<void> {
  const databaseUri = process.env.MONGODB_URI;

  if (!databaseUri) {
    throw new Error('MONGODB_URI no está definida en las variables de entorno.');
  }

  await mongoose.connect(databaseUri, {
    maxPoolSize: 10,
  });

  console.log('Connected to MongoDB successfully');
}

export default connectDatabase;
