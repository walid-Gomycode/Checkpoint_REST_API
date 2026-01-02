const User = require("../models/User");

/// create a new user
exports.addUser = async (req, res) => {
  try {
    const { name, email, password, phone } = req.body;
    const newUser = new User({ name, email, password, phone });
    //const newUser = new User(req.body);
    await newUser.save();
    res.status(201).json({ msg: "User added successfully", newUser });
  } catch (error) {
    res.status(400).json({ msg: "Added to DB failed", error });
  }
};

/// get all users
exports.getAllUsers = async (req, res) => {
  try {
    const users = await User.find();
    res.status(200).json({ msg: "Get all users success", result: users });
  } catch (error) {
    res.status(400).json({ msg: "Get all users failed", error });
  }
};

// get user by id
exports.getUserById = async (req, res) => {
  try {
    //const user = await User.findById(req.params.id);
    const { id } = req.params;
    const userToGet = await User.findById(id);
    userToGet
      ? res.status(200).json({ msg: "Get user by ID success", user: userToGet })
      : res.status(404).json({ msg: "User not found" });
  } catch (error) {
    res.status(400).json({ msg: "Get user by ID failed", error });
  }
};

// delete user by id
exports.deleteUserById = async (req, res) => {
  try {
    const { id } = req.params;
    const deletedUser = await User.findByIdAndDelete(id);
    deletedUser
      ? res
          .status(200)
          .json({ msg: "User deleted successfully", user: deletedUser })
      : res.status(404).json({ msg: "User not found" });
  } catch (error) {
    res.status(400).json({ msg: "Delete user failed", error });
  }
};

// update user by id
exports.updateUserById = async (req, res) => {
  try {
    const { id } = req.params;
    const updatedUser = await User.findByIdAndUpdate(
      id,
      { $set: { ...req.body } },
      { new: true }
    );
    updatedUser
      ? res
          .status(200)
          .json({ msg: "User updated successfully", user: updatedUser })
      : res.status(404).json({ msg: "User not found" });
  } catch (error) {
    res.status(400).json({ msg: "Update user failed", error });
  }
};
