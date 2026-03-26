const Cake = require("../models/Cake");
const { cloudinary, hasCloudinary } = require("../config/cloudinary");

// GET /api/cakes
const getCakes = async (req, res, next) => {
  try {
    const { category, featured } = req.query;
    const filter = { isAvailable: true };

    if (category) filter.category = category;
    if (featured === "true") filter.isFeatured = true;

    const cakes = await Cake.find(filter)
      .populate("category", "name")
      .sort({ createdAt: -1 });

    res.json(cakes);
  } catch (error) {
    next(error);
  }
};

// GET /api/cakes/:id
const getCake = async (req, res, next) => {
  try {
    const cake = await Cake.findById(req.params.id).populate(
      "category",
      "name",
    );
    if (!cake) {
      return res.status(404).json({ message: "Cake not found" });
    }
    res.json(cake);
  } catch (error) {
    next(error);
  }
};

// POST /api/cakes (admin)
const createCake = async (req, res, next) => {
  try {
    const { name, price, description, category, isFeatured } = req.body;

    const cakeData = {
      name,
      price,
      description,
      category,
      isFeatured: isFeatured === "true" || isFeatured === true,
    };

    // If image uploaded
    if (req.file) {
      // Cloudinary returns a URL in req.file.path; disk storage returns a local path
      cakeData.image = hasCloudinary
        ? req.file.path
        : `/uploads/${req.file.filename}`;
    }

    const cake = await Cake.create(cakeData);
    const populatedCake = await cake.populate("category", "name");

    res.status(201).json(populatedCake);
  } catch (error) {
    next(error);
  }
};

// PUT /api/cakes/:id (admin)
const updateCake = async (req, res, next) => {
  try {
    const { name, price, description, category, isFeatured, isAvailable } =
      req.body;

    const updateData = { name, price, description, category };
    if (isFeatured !== undefined)
      updateData.isFeatured = isFeatured === "true" || isFeatured === true;
    if (isAvailable !== undefined)
      updateData.isAvailable = isAvailable === "true" || isAvailable === true;

    // If new image uploaded
    if (req.file) {
      updateData.image = hasCloudinary
        ? req.file.path
        : `/uploads/${req.file.filename}`;
    }

    const cake = await Cake.findByIdAndUpdate(req.params.id, updateData, {
      new: true,
      runValidators: true,
    }).populate("category", "name");

    if (!cake) {
      return res.status(404).json({ message: "Cake not found" });
    }

    res.json(cake);
  } catch (error) {
    next(error);
  }
};

// DELETE /api/cakes/:id (admin)
const deleteCake = async (req, res, next) => {
  try {
    const cake = await Cake.findByIdAndDelete(req.params.id);
    if (!cake) {
      return res.status(404).json({ message: "Cake not found" });
    }

    // Delete image from Cloudinary if exists
    if (cake.image && cake.image.includes("cloudinary")) {
      const publicId = cake.image.split("/").slice(-1)[0].split(".")[0];
      await cloudinary.uploader.destroy(`cake-shop/${publicId}`);
    }

    res.json({ message: "Cake deleted successfully" });
  } catch (error) {
    next(error);
  }
};

// GET /api/cakes/all (admin - includes unavailable)
const getAllCakesAdmin = async (req, res, next) => {
  try {
    const cakes = await Cake.find()
      .populate("category", "name")
      .sort({ createdAt: -1 });
    res.json(cakes);
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getCakes,
  getCake,
  createCake,
  updateCake,
  deleteCake,
  getAllCakesAdmin,
};
