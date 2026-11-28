import createHttpError from 'http-errors';
import mongoose from 'mongoose';
import { Session } from '../models/session.js';
import { User } from '../models/user.js';

export const authenticate = async (req, res, next) => {
  try {
    const { accessToken, sessionId } = req.cookies || {};
    if (typeof accessToken !== 'string' || !accessToken) {
      throw createHttpError(401, 'Missing access token');
    }
    if (typeof sessionId !== 'string' || !sessionId) {
      throw createHttpError(401, 'Missing session ID');
    }
    if (!mongoose.isValidObjectId(sessionId) || !/^[0-9a-f]{64}$/.test(accessToken)) {
      throw createHttpError(401, 'Session not found');
    }

    const session = await Session.findOne({ _id: sessionId, accessToken });
    if (!session) {
      throw createHttpError(401, 'Session not found');
    }
    if (session.accessTokenValidUntil <= new Date()) {
      throw createHttpError(401, 'Access token expired');
    }

    const user = await User.findById(session.userId);
    if (!user) {
      throw createHttpError(401);
    }

    req.user = user;
    next();
  } catch (error) {
    next(error);
  }
};