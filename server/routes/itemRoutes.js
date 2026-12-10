import express from 'express';
import {createItem, getItems, getItemById} from '../controllers/itemController.js';
import upload from '../middleware/uploadMiddleware.js';
import { getAIMatches } from "../controllers/matchingController.js";
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.post('/', protect, upload.single('image'), createItem);
router.get('/',getItems);
router.get("/:id/matches", getAIMatches);
router.get('/:id',getItemById);

export default router;
