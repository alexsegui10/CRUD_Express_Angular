import mongoose from 'mongoose';
import slugify from 'slug';

const VenueSchema = new mongoose.Schema({
  name: { type: String, required: true },
  city: { type: String, required: true },
  address: { type: String, required: false }
}, { _id: false });

const ConcertSchema = new mongoose.Schema({
  slug: { type: String, lowercase: true, unique: true, index: true },
  title: { type: String, required: true },
  artist: { type: String, required: true },
  date: { type: String, required: true },     // ISO date string (YYYY-MM-DD)
  time: { type: String, required: false },     // e.g., '21:30'
  venue: { type: VenueSchema, required: true },
  price: { type: Number, required: true, min: 0 },
  capacity: { type: Number, required: false, min: 0 },
  available: { type: Number, required: false, min: 0 },
  tags: [{ type: String }]
}, { timestamps: true });

ConcertSchema.pre('save', function(next) {
  if (!this.slug) {
    const base = slugify(this.title);
    const rand = (Math.random() * Math.pow(36, 6) | 0).toString(36);
    this.slug = `${base}-${rand}`;
  }
  next();
});

export default mongoose.model('Concert', ConcertSchema);
