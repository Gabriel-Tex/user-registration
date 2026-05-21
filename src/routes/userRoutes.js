import express from "express";
import { createUser, updateUser, deleteUser, getAllUsers } from "../controllers/userController.js";

const router = express.Router();

// CRUD

router.post("/register", createUser);

router.get("/list", getAllUsers);

router.delete("/delete/:id", deleteUser);

router.put("/update/:id", updateUser);

export default router;