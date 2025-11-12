
import { getUserModel } from "../postgres/postgres.js";

// CREATE user
export const addUser = async (req, res) => {
  try {
    const UserModel = getUserModel();
    const { name, email, empid, designation } = req.body;

    const existing = await UserModel.findOne({ where: { empid } });
    if (existing)
      return res.status(400).json({ message: "Employee already exists" });

    const newUser = await UserModel.create({ name, email, empid, designation });
    res.status(201).json({ message: "User created successfully", data: newUser });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Internal server error" });
  }
};

//  GET all users
export const getAllUsers = async (req, res) => {
  try {
    const UserModel = getUserModel();
    const users = await UserModel.findAll();
    res.status(200).json(users);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to fetch users" });
  }
};

// GET single user by ID
export const getUserById = async (req, res) => {
  try {
    const UserModel = getUserModel();
    const { id } = req.params;

    const user = await UserModel.findByPk(id);
    if (!user) return res.status(404).json({ message: "User not found" });

    res.status(200).json(user);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to fetch user" });
  }
};

// UPDATE user by ID
export const updateUser = async (req, res) => {
  try {
    const UserModel = getUserModel();
    const { id } = req.params;
    const { name, email, empid, designation } = req.body;

    const user = await UserModel.findByPk(id);
    if (!user) return res.status(404).json({ message: "User not found" });

    await user.update({ name, email, empid, designation });
    res.status(200).json({ message: "User updated successfully", data: user });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to update user" });
  }
};

// DELETE user by ID
export const deleteUser = async (req, res) => {
  try {
    const UserModel = getUserModel();
    const { id } = req.params;

    const user = await UserModel.findByPk(id);
    if (!user) return res.status(404).json({ message: "User not found" });

    await user.destroy();
    res.status(200).json({ message: "User deleted successfully" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to delete user" });
  }
};

