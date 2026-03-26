require("dotenv").config();
const mongoose = require("mongoose");
const User = require("./models/User");
const Category = require("./models/Category");
const Cake = require("./models/Cake");

const seedDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("Connected to MongoDB for seeding...");

    // Clear existing data
    await User.deleteMany({});
    await Category.deleteMany({});
    await Cake.deleteMany({});

    // Create admin user
    const admin = await User.create({
      name: "Admin",
      email: "admin@cakeshop.com",
      password: "admin123",
      role: "admin",
    });
    console.log(
      "✅ Admin user created (email: admin@cakeshop.com, password: admin123)",
    );

    // Create categories
    const categories = await Category.insertMany([
      {
        name: "Classic",
        description: "Traditional flavors that never go out of style",
      },
      {
        name: "Premium",
        description: "Luxurious cakes with premium ingredients",
      },
      { name: "Signature", description: "Our chef's special creations" },
      {
        name: "Birthday",
        description: "Perfect cakes for birthday celebrations",
      },
      { name: "Wedding", description: "Elegant multi-tier wedding cakes" },
      { name: "Custom", description: "Design your own dream cake" },
    ]);
    console.log(`✅ ${categories.length} categories created`);

    // Create cakes
    const categoryMap = {};
    categories.forEach((cat) => (categoryMap[cat.name] = cat._id));

    const cakes = await Cake.insertMany([
      {
        name: "Vanilla Dream",
        price: 799,
        description:
          "Elegant vanilla layers with smooth buttercream frosting. A timeless classic that melts in your mouth.",
        category: categoryMap["Classic"],
        image:
          "https://images.unsplash.com/photo-1558636508-e0db3814bd1d?w=600&h=600&fit=crop",
        isFeatured: true,
      },
      {
        name: "Chocolate Heaven",
        price: 899,
        description:
          "Rich chocolate cake with decadent ganache frosting. Pure chocolate indulgence.",
        category: categoryMap["Premium"],
        image:
          "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600&h=600&fit=crop",
        isFeatured: true,
      },
      {
        name: "Strawberry Bliss",
        price: 999,
        description:
          "Fresh strawberries with cream cheese frosting. A perfect blend of tangy and sweet.",
        category: categoryMap["Signature"],
        image:
          "https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=600&h=600&fit=crop",
        isFeatured: true,
      },
      {
        name: "Red Velvet Luxury",
        price: 1099,
        description:
          "Classic red velvet with cream cheese icing. Velvet-soft texture with a hint of cocoa.",
        category: categoryMap["Premium"],
        image:
          "https://images.unsplash.com/photo-1586788680434-30d324b2d46f?w=600&h=600&fit=crop",
        isFeatured: true,
      },
      {
        name: "Birthday Celebration",
        price: 1199,
        description:
          "Colorful confetti cake with vanilla buttercream. Make every birthday unforgettable.",
        category: categoryMap["Birthday"],
        image:
          "https://images.unsplash.com/photo-1557925923-cd4648e211a0?w=600&h=600&fit=crop",
        isFeatured: false,
      },
      {
        name: "Wedding Elegance",
        price: 4999,
        description:
          "Three-tier wedding cake with delicate fondant flowers. A masterpiece for your special day.",
        category: categoryMap["Wedding"],
        image:
          "https://images.unsplash.com/photo-1535254973040-607b474cb50d?w=600&h=600&fit=crop",
        isFeatured: false,
      },
      {
        name: "Lemon Zest",
        price: 849,
        description:
          "Light lemon cake with tangy lemon curd filling. Refreshingly bright and delightful.",
        category: categoryMap["Classic"],
        image:
          "https://images.unsplash.com/photo-1621303837174-89787a7d4729?w=600&h=600&fit=crop",
        isFeatured: false,
      },
      {
        name: "Caramel Delight",
        price: 1049,
        description:
          "Salted caramel layers with butterscotch drizzle. A caramel lover's paradise.",
        category: categoryMap["Premium"],
        image:
          "https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?w=600&h=600&fit=crop",
        isFeatured: false,
      },
      {
        name: "Custom Creation",
        price: 1499,
        description:
          "Design your own cake with our pastry chef. Tell us your vision, we'll make it real.",
        category: categoryMap["Custom"],
        image:
          "https://images.unsplash.com/photo-1627308595171-d1b5d67129c4?w=600&h=600&fit=crop",
        isFeatured: false,
      },
    ]);
    console.log(`✅ ${cakes.length} cakes created`);

    console.log("\n🎉 Database seeded successfully!");
    console.log("Admin login: admin@cakeshop.com / admin123");

    process.exit(0);
  } catch (error) {
    console.error("❌ Seeding error:", error.message);
    process.exit(1);
  }
};

seedDB();
