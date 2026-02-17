// const { customers, warehouses, products } = require('../models/data');
// const calculateDistance = require('../utils/distance');
// const getTransportMode = require('../utils/transport');

// function calculateShipping(warehouseId, customerId, deliverySpeed) {

//   // ✅ Add validation HERE (first thing inside function)
//   if (deliverySpeed !== "standard" && deliverySpeed !== "express") {
//     throw new Error("Invalid delivery speed");
//   }

//   const warehouse = warehouses.find(w => w.id == warehouseId);
//   if (!warehouse) {
//     throw new Error("Warehouse not found");
//   }

//   const customer = customers.find(c => c.id == customerId);
//   if (!customer) {
//     throw new Error("Customer not found");
//   }

//   const product = products[0];
//   const weight = product.weight;

//   const distance = calculateDistance(
//     warehouse.lat,
//     warehouse.lng,
//     customer.lat,
//     customer.lng
//   );

//   const transport = getTransportMode(distance);

//   let shippingCharge = distance * transport.rate * weight;

//   shippingCharge += 10;

//   if (deliverySpeed === "express") {
//     shippingCharge += weight * 1.2;
//   }

//   return Number(shippingCharge.toFixed(2));
// }

// module.exports = { calculateShipping };


// const { findNearestWarehouse } = require('./warehouseService');

// function calculateShippingForSeller(sellerId, customerId, deliverySpeed) {

//   const nearestWarehouse = findNearestWarehouse(sellerId);

//   const charge = calculateShipping(
//     nearestWarehouse.id,
//     customerId,
//     deliverySpeed
//   );

//   return {
//     shippingCharge: charge,
//     nearestWarehouse: {
//       warehouseId: nearestWarehouse.id,
//       warehouseLocation: {
//         lat: nearestWarehouse.lat,
//         lng: nearestWarehouse.lng
//       }
//     }
//   };
// }

// module.exports = {
//   calculateShipping,
//   calculateShippingForSeller
// };
const db = require('../config/db');
const calculateDistance = require('../utils/distance');
const getTransportMode = require('../utils/transport');
const { findNearestWarehouse } = require('./warehouseService');

// ----------------------------------
// 1️⃣ Calculate shipping normally
// ----------------------------------
async function calculateShipping(warehouseId, customerId, deliverySpeed) {

  if (deliverySpeed !== "standard" && deliverySpeed !== "express") {
    throw new Error("Invalid delivery speed");
  }

  const [warehouseRows] = await db.query(
    "SELECT * FROM warehouses WHERE id = ?",
    [warehouseId]
  );

  if (warehouseRows.length === 0) {
    throw new Error("Warehouse not found");
  }

  const warehouse = warehouseRows[0];

  const [customerRows] = await db.query(
    "SELECT * FROM customers WHERE id = ?",
    [customerId]
  );

  if (customerRows.length === 0) {
    throw new Error("Customer not found");
  }

  const customer = customerRows[0];

  const [productRows] = await db.query("SELECT * FROM products LIMIT 1");
  const product = productRows[0];
  const weight = product.weight;

  const distance = calculateDistance(
    warehouse.lat,
    warehouse.lng,
    customer.lat,
    customer.lng
  );

  const transport = getTransportMode(distance);

  let shippingCharge = distance * transport.rate * weight;
  shippingCharge += 10;

  if (deliverySpeed === "express") {
    shippingCharge += weight * 1.2;
  }

  return Number(shippingCharge.toFixed(2));
}

// ----------------------------------
// 2️⃣ Combined logic (Seller → Nearest Warehouse → Shipping)
// ----------------------------------
async function calculateShippingForSeller(sellerId, customerId, deliverySpeed) {

  const nearestWarehouse = await findNearestWarehouse(sellerId);

  const charge = await calculateShipping(
    nearestWarehouse.id,
    customerId,
    deliverySpeed
  );

  return {
    shippingCharge: charge,
    nearestWarehouse: {
      warehouseId: nearestWarehouse.id,
      warehouseLocation: {
        lat: nearestWarehouse.lat,
        lng: nearestWarehouse.lng
      }
    }
  };
}

module.exports = {
  calculateShipping,
  calculateShippingForSeller
};
