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

export const updateNoteSchema = {
  [Segments.BODY]: Joi.object({
    title: Joi.string().trim(),
    content: Joi.string().trim(),
    tag: Joi.string().valid(...TAGS),
  })
    .min(1)
    .required(),
};

export const noteIdSchema = {
  [Segments.PARAMS]: Joi.object({ noteId: Joi.string().hex().length(24).required() }),
};