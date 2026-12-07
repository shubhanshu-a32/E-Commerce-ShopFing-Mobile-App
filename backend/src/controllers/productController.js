const mongoose = require('mongoose');
const Product = require('../models/Product');

exports.getProducts = async (req, res) => {
  try {
    const { search, category, sort, featured, trending, offer } = req.query;
    const filter = {};

    if (category && category !== 'All') filter.category = category;
    if (featured === 'true') filter.featured = true;
    if (trending === 'true') filter.trending = true;
    if (offer === 'true') filter.offerTag = { $ne: '' };
    if (search) {
      filter.$or = [
        { title: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
        { category: { $regex: search, $options: 'i' } }
      ];
    }

    const sortMap = {
      price_asc: { price: 1 },
      price_desc: { price: -1 },
      rating: { rating: -1 },
      newest: { createdAt: -1 }
    };

    const products = await Product.find(filter).sort(sortMap[sort] || { createdAt: -1 });
    res.json({ products });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getProductById = async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(404).json({ message: 'Product not found' });
    }
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ message: 'Product not found' });

    const related = await Product.find({
      category: product.category,
      _id: { $ne: product._id }
    }).limit(6);

    res.json({ product, related });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
