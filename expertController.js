const Expert = require('../models/Expert');

const getExperts = async (req, res, next) => {
  try {
    const page     = parseInt(req.query.page)  || 1;
    const limit    = parseInt(req.query.limit) || 6;
    const category = req.query.category        || '';
    const search   = req.query.search          || '';

    const filter = {};
    if (category) filter.category = category;
    if (search) {
      filter.$or = [
        { name: { $regex: search, $options: 'i' } },
        { bio:  { $regex: search, $options: 'i' } },
      ];
    }

    const total   = await Expert.countDocuments(filter);
    const experts = await Expert.find(filter)
      .select('-timeSlots')
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(limit);

    res.json({
      experts,
      pagination: { total, page, limit, totalPages: Math.ceil(total / limit) },
    });
  } catch (err) { next(err); }
};

const getExpertById = async (req, res, next) => {
  try {
    const expert = await Expert.findById(req.params.id);
    if (!expert) return res.status(404).json({ error: 'Expert not found' });
    res.json({ expert });
  } catch (err) { next(err); }
};

module.exports = { getExperts, getExpertById };