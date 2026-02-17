const express = require('express');
const cors = require('cors');

const app = express();   // ✅ First create app

app.use(cors());         // ✅ Then use cors
app.use(express.json());

module.exports = app;

const warehouseRoutes = require('./routes/warehouseRoutes');

app.use('/api/v1/warehouse', warehouseRoutes);

const shippingRoutes = require('./routes/shippingRoutes');

app.use('/api/v1/shipping-charge', shippingRoutes);

const errorHandler = require('./middlewares/errorHandler');

app.use(errorHandler);
