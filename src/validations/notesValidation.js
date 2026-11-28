import { Joi, Segments } from 'celebrate';
import { TAGS } from '../constants/tags.js';

export const createNoteSchema = {
  [Segments.BODY]: Joi.object({
    title: Joi.string().trim().required(),
    content: Joi.string().trim().default(''),
    tag: Joi.string()
      .valid(...TAGS)
      .default('Todo'),
  }),
};

export const getAllNotesSchema = {
  [Segments.QUERY]: Joi.object({
    page: Joi.number().integer().min(1),
    perPage: Joi.number().integer().min(1).max(100),
    tag: Joi.string().valid(...TAGS),
    search: Joi.string().trim(),
  }),
};

export const noteIdSchema = {
  [Segments.PARAMS]: Joi.object({ noteId: Joi.string().hex().length(24).required() }),
};

export const updateNoteSchema = {
  [Segments.PARAMS]: Joi.object({ noteId: Joi.string().hex().length(24).required() }),
  [Segments.BODY]: Joi.object({
    title: Joi.string().trim(),
    content: Joi.string().trim(),
    tag: Joi.string().valid(...TAGS),
  })
    .min(1)
    .required(),
};