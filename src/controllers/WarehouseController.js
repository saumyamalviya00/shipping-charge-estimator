const { findNearestWarehouse } = require('../services/warehouseService');
exports.getNearestWarehouse = async (req, res) => {
  try {
    const { sellerId } = req.query;

    const warehouse = await findNearestWarehouse(sellerId);

    res.json({
      warehouseId: warehouse.id,
      warehouseLocation: {
        lat: warehouse.lat,
        lng: warehouse.lng
      }
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
