import express from "express";

import {
    login,
    profile
}
from "../controllers/userController.js";

import authMiddleware from "../middlewares/authMiddleware.js";


const router=express.Router();



// Admin login
router.post(
    "/login",
    login
);



// Get logged in user
router.get(
    "/profile",
    authMiddleware,
    profile
);



export default router;