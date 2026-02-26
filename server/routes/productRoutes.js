const express = require("express");
const Product = require("../models/Product");

const router = express.Router();

/* CREATE */
router.post("/products", async (req, res) => {
  try {
    const product = new Product(req.body);
    const saved = await product.save();
    res.json(saved);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

/* READ + SEARCH + SORT */
router.get("/products", async (req, res) => {
  try {
    const { search, sort } = req.query;
    let query = {};

    if (search) {
      query.name = { $regex: search, $options: "i" };
    }

    let products = Product.find(query);

    if (sort === "price_asc") products = products.sort({ price: 1 });
    if (sort === "price_desc") products = products.sort({ price: -1 });
    if (sort === "name_asc") products = products.sort({ name: 1 });
    if (sort === "name_desc") products = products.sort({ name: -1 });

    const result = await products;
    res.json(result);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

/* DELETE */
router.delete("/products/:id", async (req, res) => {
  try {
    await Product.findByIdAndDelete(req.params.id);
    res.json({ message: "Deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;