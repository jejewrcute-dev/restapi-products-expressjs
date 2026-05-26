-- SQL to create database and products table
CREATE DATABASE IF NOT EXISTS products_db;
USE products_db;

CREATE TABLE IF NOT EXISTS products (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name TEXT NOT NULL,
  price INT NOT NULL,
  stock INT NOT NULL,
  category TEXT
);
