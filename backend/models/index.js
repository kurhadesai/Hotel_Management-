const { DataTypes } = require("sequelize");
const { sequelize } = require("../config/db");

// ---- Admin User (authentication) ----
const AdminUser = sequelize.define("AdminUser", {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  username: { type: DataTypes.STRING(100), allowNull: false, unique: true },
  email: { type: DataTypes.STRING(150), allowNull: false, unique: true },
  password: { type: DataTypes.STRING(255), allowNull: false },
}, { tableName: "admin_users" });

// ---- Home Page Slider ----
const Slider = sequelize.define("Slider", {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  heading: { type: DataTypes.STRING(150), allowNull: false },
  image: { type: DataTypes.STRING(255), allowNull: true },
  description: { type: DataTypes.STRING(500), allowNull: true },
}, { tableName: "sliders" });

// ---- Home About Section ----
const HomeAbout = sequelize.define("HomeAbout", {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  heading: { type: DataTypes.STRING(150), allowNull: false },
  image1: { type: DataTypes.STRING(255), allowNull: true },
  image2: { type: DataTypes.STRING(255), allowNull: true },
  description: { type: DataTypes.STRING(500), allowNull: true },
}, { tableName: "home_about" });

// ---- Services (Home) ----
const Service = sequelize.define("Service", {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  heading: { type: DataTypes.STRING(150), allowNull: false },
  image: { type: DataTypes.STRING(255), allowNull: true },
  details: { type: DataTypes.STRING(500), allowNull: true },
}, { tableName: "services" });

// ---- Rooms ----
const Room = sequelize.define("Room", {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  image: { type: DataTypes.STRING(255), allowNull: true },
  heading: { type: DataTypes.STRING(150), allowNull: false },
  price: { type: DataTypes.STRING(50), allowNull: false },
  size: { type: DataTypes.STRING(50), allowNull: true },
  capacity: { type: DataTypes.STRING(50), allowNull: true },
  bed: { type: DataTypes.STRING(100), allowNull: true },
  services: { type: DataTypes.STRING(300), allowNull: true },
}, { tableName: "rooms" });

// ---- Testimonials ----
const Testimonial = sequelize.define("Testimonial", {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  heading: { type: DataTypes.STRING(150), allowNull: false },
  details: { type: DataTypes.STRING(600), allowNull: true },
}, { tableName: "testimonials" });

// ---- Blog / Events ----
const BlogEvent = sequelize.define("BlogEvent", {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  image: { type: DataTypes.STRING(255), allowNull: true },
  title: { type: DataTypes.STRING(150), allowNull: false },
  heading: { type: DataTypes.STRING(150), allowNull: true },
  date: { type: DataTypes.DATEONLY, allowNull: true },
}, { tableName: "blog_events" });

// ---- About Us (About page heading/details) ----
const AboutUs = sequelize.define("AboutUs", {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  heading: { type: DataTypes.STRING(150), allowNull: false },
  details: { type: DataTypes.TEXT, allowNull: true },
}, { tableName: "about_us" });

// ---- About Page Services list ----
const AboutService = sequelize.define("AboutService", {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  heading: { type: DataTypes.STRING(150), allowNull: false },
}, { tableName: "about_services" });

// ---- Restaurants ----
const Restaurant = sequelize.define("Restaurant", {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  heading: { type: DataTypes.STRING(150), allowNull: false },
  image: { type: DataTypes.STRING(255), allowNull: true },
}, { tableName: "restaurants" });

// ---- Video ----
const Video = sequelize.define("Video", {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  image: { type: DataTypes.STRING(255), allowNull: true },
  title: { type: DataTypes.STRING(150), allowNull: false },
  details: { type: DataTypes.STRING(400), allowNull: true },
  link: { type: DataTypes.TEXT, allowNull: true },
}, { tableName: "videos" });

// ---- Gallery ----
const Gallery = sequelize.define("Gallery", {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  heading: { type: DataTypes.STRING(150), allowNull: false },
  image: { type: DataTypes.STRING(255), allowNull: true },
}, { tableName: "gallery" });

// ---- Contact Info (single record, hotel details) ----
const Info = sequelize.define("Info", {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  details: { type: DataTypes.TEXT, allowNull: true },
  address: { type: DataTypes.TEXT, allowNull: true },
  mobile: { type: DataTypes.STRING(20), allowNull: true },
  email: { type: DataTypes.STRING(150), allowNull: true },
}, { tableName: "info" });

// ---- Google Map embed link ----
const MapLink = sequelize.define("MapLink", {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  link: { type: DataTypes.TEXT, allowNull: false },
}, { tableName: "map_links" });

// ---- Contact form submissions ----
const ContactMessage = sequelize.define("ContactMessage", {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  name: { type: DataTypes.STRING(150), allowNull: false },
  email: { type: DataTypes.STRING(150), allowNull: false },
  message: { type: DataTypes.TEXT, allowNull: false },
}, { tableName: "contact_messages" });

// ---- Room Bookings ----
const Booking = sequelize.define("Booking", {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  roomId: { type: DataTypes.INTEGER, allowNull: false, field: "room_id" },
  guestName: { type: DataTypes.STRING(150), allowNull: false, field: "guest_name" },
  guestEmail: { type: DataTypes.STRING(150), allowNull: false, field: "guest_email" },
  guestPhone: { type: DataTypes.STRING(20), allowNull: true, field: "guest_phone" },
  checkIn: { type: DataTypes.DATEONLY, allowNull: false, field: "check_in" },
  checkOut: { type: DataTypes.DATEONLY, allowNull: false, field: "check_out" },
  guests: { type: DataTypes.INTEGER, allowNull: true, defaultValue: 1 },
  status: {
    type: DataTypes.ENUM("pending", "confirmed", "cancelled"),
    defaultValue: "pending",
  },
}, { tableName: "bookings" });

Room.hasMany(Booking, { foreignKey: "roomId", as: "bookings", onDelete: "CASCADE" });
Booking.belongsTo(Room, { foreignKey: "roomId", as: "room" });

module.exports = {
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
  ContactMessage,
  Booking,
};
