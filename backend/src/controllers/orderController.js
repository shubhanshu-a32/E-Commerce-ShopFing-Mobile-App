const Cart = require('../models/Cart');
const Order = require('../models/Order');

exports.placeOrder = async (req, res) => {
  try {
    const { shippingAddress, paymentMethod = 'Card' } = req.body;
    const { fullName, phone, street, city, postalCode } = shippingAddress || {};
    if (!fullName || !phone || !street || !city || !postalCode) {
      return res.status(400).json({ message: 'Complete shipping address is required' });
    }

    const cart = await Cart.findOne({ user: req.user._id }).populate('items.product');
    const validItems = (cart?.items || []).filter((i) => i.product);
    if (!validItems.length) {
      return res.status(400).json({ message: 'Your cart is empty' });
    }

    const items = validItems.map((i) => ({
      product: i.product._id,
      title: i.product.title,
      image: i.product.images[0],
      price: i.product.price,
      quantity: i.quantity
    }));

    const subtotal = Math.round(items.reduce((sum, i) => sum + i.price * i.quantity, 0));
    const shippingFee = subtotal >= 999 ? 0 : 79;
    const total = subtotal + shippingFee;

    const order = await Order.create({
      user: req.user._id,
      items,
      shippingAddress: { fullName, phone, street, city, postalCode },
      paymentMethod,
      subtotal,
      shippingFee,
      total
    });

    cart.items = [];
    await cart.save();

    res.status(201).json({ order });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getOrders = async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user._id }).sort({ createdAt: -1 });
    res.json({ orders });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
