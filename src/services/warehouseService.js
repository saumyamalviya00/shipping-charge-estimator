// const { sellers, warehouses } = require('../models/data');
// const calculateDistance = require('../utils/distance');

// function findNearestWarehouse(sellerId) {

//   const seller = sellers.find(s => s.id == sellerId);
//   if (!seller) {
//     throw new Error("Seller not found");
//   }

//   let nearest = null;
//   let minDistance = Infinity;

//   warehouses.forEach(warehouse => {
//     const distance = calculateDistance(
//       seller.lat,
//       seller.lng,
//       warehouse.lat,
//       warehouse.lng
//     );

//     if (distance < minDistance) {
//       minDistance = distance;
//       nearest = warehouse;
//     }
//   });

//   return nearest;
// }

// module.exports = { findNearestWarehouse };

const db = require('../config/db');
const calculateDistance = require('../utils/distance');

async function findNearestWarehouse(sellerId) {

  const [sellerRows] = await db.query(
    "SELECT * FROM sellers WHERE id = ?",
    [sellerId]
  );

  if (sellerRows.length === 0) {
    throw new Error("Seller not found");
  }

  const seller = sellerRows[0];

  const [warehouses] = await db.query("SELECT * FROM warehouses");

  let nearest = null;
  let minDistance = Infinity;

  for (let warehouse of warehouses) {
    const distance = calculateDistance(
      seller.lat,
      seller.lng,
      warehouse.lat,
      warehouse.lng
    );

    if (distance < minDistance) {
      minDistance = distance;
      nearest = warehouse;
    }
  }

  return nearest;
}

module.exports = { findNearestWarehouse };
