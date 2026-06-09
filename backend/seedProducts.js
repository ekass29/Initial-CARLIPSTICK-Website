import dns from "dns";
dns.setServers(["8.8.8.8", "8.8.4.4"]);

import mongoose from "mongoose";
import dotenv from "dotenv";
import Product from "./Product.js";

dotenv.config();

const products = [
  {
    name: "Oil Stain Remover",
    image: "/products/OSR.png",
    price: "₹299",
    category: "HOMECARE",
  },
  {
    name: "Car Shampoo + Polish",
    image: "/products/CSP.png",
    price: "₹399",
    category: "CARCARE",
  },
  {
    name: "Dashboard Shine",
    image: "/products/DS.png",
    price: "₹299",
    category: "CARCARE",
  },
  {
    name: "Super Tyre Shine",
    image: "/products/STS.png",
    price: "₹349",
    category: "CARCARE",
  },
  {
    name: "Plastic & Leather Cleaner",
    image: "/products/PLC.png",
    price: "₹349",
    category: "CARCARE",
  },
  {
    name: "Upholstery Cleaner",
    image: "/products/UC.png",
    price: "₹349",
    category: "CARCARE",
  },
  {
    name: "Perfect Degreaser",
    image: "/products/PD.png",
    price: "₹349",
    category: "CARCARE",
  },
  {
    name: "Lemon Grass",
    image: "/products/LG.png",
    price: "₹349",
    category: "HOMECARE",
  },
  {
    name: "Crystal Cool",
    image: "/products/CC.png",
    price: "₹349",
    category: "HOMECARE",
  },
  {
    name: "Sandal Wood",
    image: "/products/SW.png",
    price: "₹349",
    category: "HOMECARE",
  },
  {
    name: "Jasmine Bloom",
    image: "/products/JB.png",
    price: "₹349",
    category: "HOMECARE",
  },
  {
    name: "Green Apple",
    image: "/products/GA.png",
    price: "₹349",
    category: "HOMECARE",
  },
  {
    name: "Natural Rose",
    image: "/products/NR.png",
    price: "₹349",
    category: "HOMECARE",
  },
  {
    name: "Cream Wax Polish",
    image: "/products/CWP.png",
    price: "₹349",
    category: "CARCARE",
  },
  {
    name: "Rubbing Compound",
    image: "/products/RC.png",
    price: "₹349",
    category: "CARCARE",
  },
  {
    name: "Perfect Finishing Compound",
    image: "/products/PFC.png",
    price: "₹349",
    category: "CARCARE",
  },
  {
    name: "Sneak Revive",
    image: "/products/SR.png",
    price: "₹349",
    category: "SHOECARE",
  },
  {
    name: "Shoe Cleaner",
    image: "/products/SC.png",
    price: "₹349",
    category: "SHOECARE",
  },
];

const seedProducts = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    await Product.deleteMany();

    await Product.insertMany(products);

    console.log("✅ 18 Products Added Successfully");

    process.exit();
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
};

seedProducts();