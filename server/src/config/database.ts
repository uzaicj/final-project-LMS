
import mongoose from 'mongoose';

async function connectDatabase(): Promise<void> {
  const isProduction = process.env.NODE_ENV === 'production';

  const databaseUri =
    process.env.MONGODB_URI ??
    (isProduction
      ? undefined
      : 'mongodb://127.0.0.1:27017/english-lms');

  if (!databaseUri) {
    throw new Error('MONGODB_URI no está definida en las variables de entorno.');
  }

  await mongoose.connect(databaseUri, {
    maxPoolSize: 10,
  });

  console.log('Connected to MongoDB successfully');
}

export default connectDatabase;
