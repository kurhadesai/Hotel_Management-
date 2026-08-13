require("dotenv").config();
const bcrypt = require("bcryptjs");
const path = require("path");
const fs = require("fs");

const { sequelize, connectDB } = require("../config/db");
const {
  AdminUser,
  Slider,
  HomeAbout,
  Service,
  Room,
  Testimonial,
  BlogEvent,
  AboutUs,
  AboutService,
  Restaurant,
  Video,
  Gallery,
  Info,
  MapLink,
} = require("../models");

const seedDataPath = path.join(__dirname, "seed_data.json");
const seedData = JSON.parse(fs.readFileSync(seedDataPath, "utf-8"));

const run = async () => {
  await connectDB();
  await sequelize.sync(); // creates tables if they don't already exist

  // ---- 1. Default admin user ----
  const username = process.env.ADMIN_USERNAME || "admin";
  const email = process.env.ADMIN_EMAIL || "admin@hotel.com";
  const password = process.env.ADMIN_PASSWORD || "Admin@123";

  const existingAdmin = await AdminUser.findOne({ where: { username } });
  if (!existingAdmin) {
    const hashedPassword = await bcrypt.hash(password, 10);
    await AdminUser.create({ username, email, password: hashedPassword });
    console.log(`✔ Default admin created -> username: "${username}", password: "${password}"`);
  } else {
    console.log(`ℹ Admin "${username}" already exists, skipping creation.`);
  }

  // ---- 2. Content data migrated from the original Django/SQLite project ----
  const importIfEmpty = async (model, rows, label) => {
    const count = await model.count();
    if (count > 0) {
      console.log(`ℹ ${label} already has ${count} record(s), skipping seed.`);
      return;
    }
    if (!rows || rows.length === 0) {
      console.log(`ℹ No seed rows for ${label}.`);
      return;
    }
    await model.bulkCreate(rows);
    console.log(`✔ Seeded ${rows.length} ${label} record(s).`);
  };

  await importIfEmpty(Slider, seedData.sliders, "Slider");
  await importIfEmpty(HomeAbout, seedData.homeAbout, "HomeAbout");
  await importIfEmpty(Service, seedData.services, "Service");
  await importIfEmpty(Room, seedData.rooms, "Room");
  await importIfEmpty(Testimonial, seedData.testimonials, "Testimonial");
  await importIfEmpty(BlogEvent, seedData.blogEvents, "BlogEvent");
  await importIfEmpty(AboutUs, seedData.aboutUs, "AboutUs");
  await importIfEmpty(AboutService, seedData.aboutServices, "AboutService");
  await importIfEmpty(Restaurant, seedData.restaurants, "Restaurant");
  await importIfEmpty(Video, seedData.videos, "Video");
  await importIfEmpty(Gallery, seedData.gallery, "Gallery");
  await importIfEmpty(Info, seedData.info, "Info");
  await importIfEmpty(MapLink, seedData.map, "MapLink");

  console.log("\n✅ Seeding complete.");
  process.exit(0);
};

run().catch((err) => {
  console.error("Seeding failed:", err);
  process.exit(1);
});
