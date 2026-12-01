import express from "express";
import { protect } from "../middleware/authMiddleware.js";
import { getSharedItems, getStarredMessages } from "../controllers/conversationController.js";

const router = express.Router();

router.use(protect);

router.get("/starred", getStarredMessages);
router.get("/shared-items", getSharedItems);

export default router;