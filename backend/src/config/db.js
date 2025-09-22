import mongoose from 'mongoose';

const uri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/tixdb';
mongoose.connect(uri)
  .then(() => console.log('[DB] connected'))
  .catch((err) => {
    console.error('[DB] error', err);
    process.exit(1);
  });
