const Product = require("../models/Product");

exports.createProduct = async (
  req,
  res
) => {
  try {
    const { name, description, category, price, discountPrice, stock, featured } = req.body;
    
    // Get uploaded image URLs from Cloudinary
    const images = req.files ? req.files.map(file => file.path) : [];

    const product = await Product.create({
      name,
      description,
      category,
      price,
      discountPrice: discountPrice || 0,
      stock: stock || 0,
      images,
      featured: featured || false,
    });

    res.status(201).json(product);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

exports.getProducts = async (
  req,
  res
) => {
  try {
    const products =
      await Product.find().populate(
        "category"
      );

    res.json(products);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

exports.getProduct = async (
  req,
  res
) => {
  try {
    const product =
      await Product.findById(
        req.params.id
      ).populate("category");

    if (!product) {
      return res.status(404).json({
        message: "Product not found",
      });
    }

    res.json(product);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

exports.updateProduct = async (
  req,
  res
) => {
  try {
    const { name, description, category, price, discountPrice, stock, featured } = req.body;
    
    // Get existing product
    let product = await Product.findById(req.params.id);
    
    if (!product) {
      return res.status(404).json({
        message: "Product not found",
      });
    }

    // Handle new images if uploaded
    let images = product.images;
    if (req.files && req.files.length > 0) {
      images = req.files.map(file => file.path);
    }

    // Update product with new data
    product = await Product.findByIdAndUpdate(
      req.params.id,
      {
        name: name || product.name,
        description: description || product.description,
        category: category || product.category,
        price: price !== undefined ? price : product.price,
        discountPrice: discountPrice !== undefined ? discountPrice : product.discountPrice,
        stock: stock !== undefined ? stock : product.stock,
        images,
        featured: featured !== undefined ? featured : product.featured,
      },
      { new: true }
    );

    res.json(product);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

exports.deleteProduct = async (
  req,
  res
) => {
  try {
    await Product.findByIdAndDelete(
      req.params.id
    );

    res.json({
      success: true,
      message:
        "Product deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};