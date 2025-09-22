import Concert from '../models/concert.model.js';

export async function list(req, res) {
  try {
    const { q, tag, page = 1, limit = 20 } = req.query;
    const filter = {};
    if (q) {
      filter.$or = [
        { title: new RegExp(q, 'i') },
        { artist: new RegExp(q, 'i') },
        { 'venue.city': new RegExp(q, 'i') }
      ];
    }
    if (tag) filter.tags = tag;

    const skip = (Number(page) - 1) * Number(limit);
    const [items, total] = await Promise.all([
      Concert.find(filter).sort({ date: 1, time: 1 }).skip(skip).limit(Number(limit)),
      Concert.countDocuments(filter)
    ]);
    res.json({ items, total, page: Number(page), limit: Number(limit) });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'An error occurred' });
  }
}

export async function getOne(req, res) {
  try {
    const { slug } = req.params;
    const doc = await Concert.findOne({ slug });
    if (!doc) return res.status(404).json({ error: 'Concert not found' });
    res.json(doc);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'An error occurred' });
  }
}

export async function create(req, res) {
  try {
    const payload = req.body;
    const doc = new Concert(payload);
    const saved = await doc.save();
    res.status(201).json(saved);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'An error occurred' });
  }
}

export async function update(req, res) {
  try {
    const { slug } = req.params;
    const old = await Concert.findOne({ slug });
    if (!old) return res.status(404).json({ error: 'Concert not found' });

    const willChangeSlug = req.body.title && req.body.title !== old.title;
    Object.assign(old, req.body);
    if (willChangeSlug) old.slug = undefined; // re-slugify on save
    const saved = await old.save();
    res.json(saved);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'An error occurred' });
  }
}

export async function remove(req, res) {
  try {
    const { slug } = req.params;
    const deleted = await Concert.findOneAndDelete({ slug });
    if (!deleted) return res.status(404).json({ error: 'Concert not found' });
    res.json(deleted);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'An error occurred' });
  }
}
