const { calculateShipping ,calculateShippingForSeller} = require('../services/shippingService');

exports.getShippingCharge = async (req, res) => {
  try {

    const { warehouseId, customerId, deliverySpeed } = req.query;

    const charge = await calculateShipping(
      warehouseId,
      customerId,
      deliverySpeed
    );

    res.json({ shippingCharge: charge });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.calculateShippingCombined = async (req, res) => {
  try {
    const { sellerId, customerId, deliverySpeed } = req.body;

    console.log("Seller ID:", sellerId);
    console.log("Customer ID:", customerId);
    console.log("Delivery Speed:", deliverySpeed);

    if (!sellerId || !customerId || !deliverySpeed) {
      return res.status(400).json({
        message: "sellerId, customerId and deliverySpeed are required"
      });
    }

    const result = await calculateShippingForSeller(
      sellerId,
      customerId,
      deliverySpeed
    );

    console.log("Final Result:", result);

    return res.json(result);

  } catch (error) {
    console.error("ERROR:", error);
    return res.status(500).json({ message: error.message });
  }
};
