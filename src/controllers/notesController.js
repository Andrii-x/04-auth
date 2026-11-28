import createHttpError from 'http-errors';
import { Note } from '../models/note.js';
import { asyncHandler } from '../utils/asyncHandler.js';

const noteNotFound = () => createHttpError(404, 'Note not found');

export const createNote = asyncHandler(async (req, res) => {
  const note = await Note.create({ ...req.body, userId: req.user._id });
  res.status(201).json(note);
});

export const getAllNotes = asyncHandler(async (req, res) => {
  const page = Math.max(Number.parseInt(req.query.page, 10) || 1, 1);
  const perPage = Math.min(Math.max(Number.parseInt(req.query.perPage, 10) || 10, 1), 100);
  const filter = { userId: req.user._id };

  if (req.query.tag) {
    filter.tag = req.query.tag;
  }

  if (req.query.search) {
    const escapedSearch = req.query.search.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    filter.$or = [
      { title: { $regex: escapedSearch, $options: 'i' } },
      { content: { $regex: escapedSearch, $options: 'i' } },
    ];
  }

  const [notes, totalNotes] = await Promise.all([
    Note.find(filter)
      .sort({ createdAt: -1 })
      .skip((page - 1) * perPage)
      .limit(perPage),
    Note.countDocuments(filter),
  ]);

  res.status(200).json({
    notes,
    totalNotes,
    page,
    perPage,
    totalPages: Math.ceil(totalNotes / perPage),
  });
});

export const getNoteById = asyncHandler(async (req, res) => {
  const note = await Note.findOne({ _id: req.params.noteId, userId: req.user._id });
  if (!note) {
    throw noteNotFound();
  }

  res.status(200).json(note);
});

export const updateNote = asyncHandler(async (req, res) => {
  const note = await Note.findOneAndUpdate(
    { _id: req.params.noteId, userId: req.user._id },
    req.body,
    { returnDocument: 'after', runValidators: true },
  );
  if (!note) {
    throw noteNotFound();
  }

  res.status(200).json(note);
});

export const deleteNote = asyncHandler(async (req, res) => {
  const note = await Note.findOneAndDelete({ _id: req.params.noteId, userId: req.user._id });
  if (!note) {
    throw noteNotFound();
  }

  res.status(200).json(note);
});