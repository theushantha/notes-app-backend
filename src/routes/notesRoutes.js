import express from 'express';
import { createNote, deleteNote,  getAllNotes , updateNote } from '../controllers/notesController.js';
import { getNoteById } from '../controllers/notesController.js';

const router = express.Router();

router.get("/",getAllNotes);

router.get("/:id",getNoteById);

router.post("/",createNote);

router.put("/:id",updateNote)

router.delete("/:id",deleteNote)

export default router;







