const express = require("express");
const cors = require("cors");
const { Sequelize, DataTypes } = require("sequelize");
require("dotenv").config();

const app = express();
const PORT = process.env.PORT || 3001;

const sequelize = new Sequelize(process.env.DATABASE_URL || "sqlite://./db.sqlite3", {});

const Product = sequelize.define(
  "Product",
  {
    name: {
      type: DataTypes.STRING(150),
      allowNull: false,
    },
    price: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false,
    },
    description: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    category: {
      type: DataTypes.STRING(100),
      allowNull: true,
    },
    image: {
      type: DataTypes.BLOB("long"),
      allowNull: true,
    },
  },
  {}
);

app.use(cors());
app.use(express.json({ limit: "10mb" }));

const formatProductResponse = (product) => {
  const productData = product.toJSON();
  if (productData.image && Buffer.isBuffer(productData.image)) {
    const base64 = productData.image.toString("base64");

    const imageType = base64.startsWith("/9j/") ? "jpeg" : base64.startsWith("iVBORw0KGgo") ? "png" : base64.startsWith("R0lGODlh") ? "gif" : base64.startsWith("UklGR") ? "webp" : "png";
    productData.image = `data:image/${imageType};base64,${base64}`;
  }
  return productData;
};

app.get("/products", async (req, res) => {
  try {
    const products = await Product.findAll();
    const formattedProducts = products.map(formatProductResponse);
    res.json(formattedProducts);
  } catch (err) {
    console.error("Database query error:", err);
    res.status(500).json({ error: "Failed to retrieve products" });
  }
});

app.get("/products/:id", async (req, res) => {
  try {
    const { id } = req.params;

    const product = await Product.findByPk(id);

    if (!product) {
      res.status(404).json({ error: "Product not found" });
    } else {
      res.json(formatProductResponse(product));
    }
  } catch (err) {
    console.error("Database query error:", err);
    res.status(500).json({ error: "Failed to retrieve product" });
  }
});

app.post("/products", async (req, res) => {
  try {
    const { name, price, description, category, image } = req.body;

    if (!name || price == null) {
      return res.status(400).json({ error: "Name and price are required" });
    }

    let imageBuffer = null;
    if (image && typeof image === "string" && image.startsWith("data:")) {
      const base64Data = image.split(",")[1];
      imageBuffer = Buffer.from(base64Data, "base64");
    }

    const newProduct = await Product.create({
      name,
      price,
      description,
      category,
      image: imageBuffer,
    });

    res.status(201).json(formatProductResponse(newProduct));
  } catch (err) {
    if (err.name === "SequelizeValidationError") {
      const messages = err.errors.map((e) => e.message);
      return res.status(400).json({ error: messages.join(", ") });
    }
    console.error("Database query error:", err);
    res.status(500).json({ error: "Failed to add product" });
  }
});

app.put("/products/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { name, price, description, category, image } = req.body;

    if (!name || price == null) {
      return res.status(400).json({ error: "Name and price are required" });
    }

    let imageBuffer = image;
    if (image && typeof image === "string" && image.startsWith("data:")) {
      const base64Data = image.split(",")[1];
      imageBuffer = Buffer.from(base64Data, "base64");
    }

    const [updateCount] = await Product.update(
      { name, price, description, category, image: imageBuffer },
      {
        where: { id: id },
      }
    );

    if (updateCount === 0) {
      res.status(404).json({ error: "Product not found" });
    } else {
      const updatedProduct = await Product.findByPk(id);
      res.json(formatProductResponse(updatedProduct));
    }
  } catch (err) {
    if (err.name === "SequelizeValidationError") {
      const messages = err.errors.map((e) => e.message);
      return res.status(400).json({ error: messages.join(", ") });
    }
    console.error("Database query error:", err);
    res.status(500).json({ error: "Failed to update product" });
  }
});

app.delete("/products/:id", async (req, res) => {
  try {
    const { id } = req.params;

    const deleteCount = await Product.destroy({
      where: { id: id },
    });

    if (deleteCount === 0) {
      res.status(404).json({ error: "Product not found" });
    } else {
      res.status(204).send();
    }
  } catch (err) {
    console.error("Database query error:", err);
    res.status(500).json({ error: "Failed to delete product" });
  }
});

const startServer = async () => {
  try {
    await sequelize.authenticate();
    console.log("Database connection established successfully.");
    await sequelize.sync();
    console.log("All models were synchronized successfully.");

    app.listen(PORT, () => {
      console.log(`Server is running on http://localhost:${PORT}`);
    });
  } catch (err) {
    console.error("Unable to connect to the database or sync models:", err);
  }
};

startServer();
