-- =========================================================
-- Hotel Management System - MySQL Database Schema
-- Import this file to create the database structure used by
-- the Node.js/Express backend (Sequelize models mirror this).
--
-- Usage:
--   mysql -u root -p < database.sql
-- =========================================================

CREATE DATABASE IF NOT EXISTS hotel_management
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE hotel_management;

-- ---------------------------------------------------------
-- Admin users (authentication)
-- ---------------------------------------------------------
CREATE TABLE IF NOT EXISTS admin_users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  username VARCHAR(100) NOT NULL UNIQUE,
  email VARCHAR(150) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  created_at DATETIME NOT NULL,
  updated_at DATETIME NOT NULL
) ENGINE=InnoDB;

-- ---------------------------------------------------------
-- Home page slider
-- ---------------------------------------------------------
CREATE TABLE IF NOT EXISTS sliders (
  id INT AUTO_INCREMENT PRIMARY KEY,
  heading VARCHAR(150) NOT NULL,
  image VARCHAR(255),
  description VARCHAR(500),
  created_at DATETIME NOT NULL,
  updated_at DATETIME NOT NULL
) ENGINE=InnoDB;

-- ---------------------------------------------------------
-- Home page "About" section
-- ---------------------------------------------------------
CREATE TABLE IF NOT EXISTS home_about (
  id INT AUTO_INCREMENT PRIMARY KEY,
  heading VARCHAR(150) NOT NULL,
  image1 VARCHAR(255),
  image2 VARCHAR(255),
  description VARCHAR(500),
  created_at DATETIME NOT NULL,
  updated_at DATETIME NOT NULL
) ENGINE=InnoDB;

-- ---------------------------------------------------------
-- Services shown on the home page
-- ---------------------------------------------------------
CREATE TABLE IF NOT EXISTS services (
  id INT AUTO_INCREMENT PRIMARY KEY,
  heading VARCHAR(150) NOT NULL,
  image VARCHAR(255),
  details VARCHAR(500),
  created_at DATETIME NOT NULL,
  updated_at DATETIME NOT NULL
) ENGINE=InnoDB;

-- ---------------------------------------------------------
-- Rooms
-- ---------------------------------------------------------
CREATE TABLE IF NOT EXISTS rooms (
  id INT AUTO_INCREMENT PRIMARY KEY,
  image VARCHAR(255),
  heading VARCHAR(150) NOT NULL,
  price VARCHAR(50) NOT NULL,
  size VARCHAR(50),
  capacity VARCHAR(50),
  bed VARCHAR(100),
  services VARCHAR(300),
  created_at DATETIME NOT NULL,
  updated_at DATETIME NOT NULL
) ENGINE=InnoDB;

-- ---------------------------------------------------------
-- Testimonials
-- ---------------------------------------------------------
CREATE TABLE IF NOT EXISTS testimonials (
  id INT AUTO_INCREMENT PRIMARY KEY,
  heading VARCHAR(150) NOT NULL,
  details VARCHAR(600),
  created_at DATETIME NOT NULL,
  updated_at DATETIME NOT NULL
) ENGINE=InnoDB;

-- ---------------------------------------------------------
-- Blog / Events
-- ---------------------------------------------------------
CREATE TABLE IF NOT EXISTS blog_events (
  id INT AUTO_INCREMENT PRIMARY KEY,
  image VARCHAR(255),
  title VARCHAR(150) NOT NULL,
  heading VARCHAR(150),
  date DATE,
  created_at DATETIME NOT NULL,
  updated_at DATETIME NOT NULL
) ENGINE=InnoDB;

-- ---------------------------------------------------------
-- About Us page heading/details
-- ---------------------------------------------------------
CREATE TABLE IF NOT EXISTS about_us (
  id INT AUTO_INCREMENT PRIMARY KEY,
  heading VARCHAR(150) NOT NULL,
  details TEXT,
  created_at DATETIME NOT NULL,
  updated_at DATETIME NOT NULL
) ENGINE=InnoDB;

-- ---------------------------------------------------------
-- About page - services list
-- ---------------------------------------------------------
CREATE TABLE IF NOT EXISTS about_services (
  id INT AUTO_INCREMENT PRIMARY KEY,
  heading VARCHAR(150) NOT NULL,
  created_at DATETIME NOT NULL,
  updated_at DATETIME NOT NULL
) ENGINE=InnoDB;

-- ---------------------------------------------------------
-- Restaurants
-- ---------------------------------------------------------
CREATE TABLE IF NOT EXISTS restaurants (
  id INT AUTO_INCREMENT PRIMARY KEY,
  heading VARCHAR(150) NOT NULL,
  image VARCHAR(255),
  created_at DATETIME NOT NULL,
  updated_at DATETIME NOT NULL
) ENGINE=InnoDB;

-- ---------------------------------------------------------
-- Promotional videos
-- ---------------------------------------------------------
CREATE TABLE IF NOT EXISTS videos (
  id INT AUTO_INCREMENT PRIMARY KEY,
  image VARCHAR(255),
  title VARCHAR(150) NOT NULL,
  details VARCHAR(400),
  link TEXT,
  created_at DATETIME NOT NULL,
  updated_at DATETIME NOT NULL
) ENGINE=InnoDB;

-- ---------------------------------------------------------
-- Gallery
-- ---------------------------------------------------------
CREATE TABLE IF NOT EXISTS gallery (
  id INT AUTO_INCREMENT PRIMARY KEY,
  heading VARCHAR(150) NOT NULL,
  image VARCHAR(255),
  created_at DATETIME NOT NULL,
  updated_at DATETIME NOT NULL
) ENGINE=InnoDB;

-- ---------------------------------------------------------
-- Hotel contact information (single/multiple record(s))
-- ---------------------------------------------------------
CREATE TABLE IF NOT EXISTS info (
  id INT AUTO_INCREMENT PRIMARY KEY,
  details TEXT,
  address TEXT,
  mobile VARCHAR(20),
  email VARCHAR(150),
  created_at DATETIME NOT NULL,
  updated_at DATETIME NOT NULL
) ENGINE=InnoDB;

-- ---------------------------------------------------------
-- Google Maps embed link
-- ---------------------------------------------------------
CREATE TABLE IF NOT EXISTS map_links (
  id INT AUTO_INCREMENT PRIMARY KEY,
  link TEXT NOT NULL,
  created_at DATETIME NOT NULL,
  updated_at DATETIME NOT NULL
) ENGINE=InnoDB;

-- ---------------------------------------------------------
-- Contact form submissions / enquiries
-- ---------------------------------------------------------
CREATE TABLE IF NOT EXISTS contact_messages (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(150) NOT NULL,
  email VARCHAR(150) NOT NULL,
  message TEXT NOT NULL,
  created_at DATETIME NOT NULL,
  updated_at DATETIME NOT NULL
) ENGINE=InnoDB;

-- ---------------------------------------------------------
-- Room bookings
-- ---------------------------------------------------------
CREATE TABLE IF NOT EXISTS bookings (
  id INT AUTO_INCREMENT PRIMARY KEY,
  room_id INT NOT NULL,
  guest_name VARCHAR(150) NOT NULL,
  guest_email VARCHAR(150) NOT NULL,
  guest_phone VARCHAR(20),
  check_in DATE NOT NULL,
  check_out DATE NOT NULL,
  guests INT DEFAULT 1,
  status ENUM('pending', 'confirmed', 'cancelled') DEFAULT 'pending',
  created_at DATETIME NOT NULL,
  updated_at DATETIME NOT NULL,
  CONSTRAINT fk_bookings_room
    FOREIGN KEY (room_id) REFERENCES rooms(id)
    ON DELETE CASCADE
) ENGINE=InnoDB;

-- =========================================================
-- Notes:
-- - This schema is also auto-created by Sequelize (sequelize.sync())
--   the first time the backend server starts, so running this file
--   manually is optional but recommended for production setups.
-- - Run `npm run seed` in /backend after the database exists to create
--   the default admin account and import the original hotel content.
-- =========================================================
