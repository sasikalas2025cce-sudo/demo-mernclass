
import express from 'express';

import {
    addStudent
} from '../Controller/Student.js';

const router = express.Router();

router.post('/add', addStudent);

export default router;
