import dotenv from 'dotenv';
dotenv.config();
import mongoose from 'mongoose';
import '../src/config/db.js';
import Concert from '../src/models/concert.model.js';

async function run() {
  await Concert.deleteMany({});
  const data = [
    {
      title: 'Rock Night',
      artist: 'The Loud Ones',
      date: '2025-11-20',
      time: '21:30',
      venue: { name: 'Sala Aurora', city: 'Valencia', address: 'C/ Música 12' },
      price: 25,
      capacity: 800,
      available: 640,
      tags: ['rock', 'live']
    },
    {
      title: 'Jazz & Chill',
      artist: 'Blue Waves',
      date: '2025-12-05',
      time: '20:00',
      venue: { name: 'Cafe Central', city: 'Madrid', address: 'Gran Vía 45' },
      price: 18,
      capacity: 200,
      available: 150,
      tags: ['jazz']
    },
    {
      title: 'EDM Festival',
      artist: 'DJ Aurora',
      date: '2025-10-31',
      time: '23:59',
      venue: { name: 'Open Arena', city: 'Barcelona', address: 'Av. Port 2' },
      price: 39,
      capacity: 5000,
      available: 4200,
      tags: ['edm', 'festival']
    }
  ];
  const inserted = await Concert.insertMany(data);
  console.log('Seed inserted:', inserted.length);
  mongoose.connection.close();
}

run().catch((e) => { console.error(e); process.exit(1); });
