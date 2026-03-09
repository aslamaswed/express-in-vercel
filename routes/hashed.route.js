import express from 'express';
import { hashed } from '../controllers/hashed.controller.js';

const router = express.Router();

router.post('/hashed',hashed);

export default router;