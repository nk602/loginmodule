const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/userModel");
// SIGNUP USER
exports.signup = async (req, res) => {
  const { email, password,name,description} = req.body;
  const hashedPassword = await bcrypt.hash(password, 10);
  const newUser = new User({
    name,
    description,
    email,
    password: hashedPassword
  });
  try {
    await newUser.save();
    res.status(201).send("User registered successfully");
  } catch (error) {
    console.log("log",error)
    res.status(500).json({ error: "Error signing up" });
  }
};
// LOGIN USER
exports.login = async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email });
  if (!user || !(await bcrypt.compare(password, user.password))) {
    return res.status(401).json({ error: "Invalid credentials" });
  }
  const token = jwt.sign({ userId: user._id }, "secret", { expiresIn: "1h" });
  res.json({ email:user.email,token });
};
//GET ALL USERs
exports.getAllUsers = async (req, res) => {
  try {
    const users = await User.find().select("-password"); 
    res.json(users);
  } catch (error) {
    res.status(500).json({ error: "Error fetching users" });
  }
};
  