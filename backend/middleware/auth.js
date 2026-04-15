import { v4 as uuidv4 } from 'uuid';
import database from '../db/init.js';

// Session storage (in production, use Redis or similar)
export const sessions = new Map();

export async function loginUser(username, password) {
  const user = await database.get(
    'SELECT * FROM users WHERE username = ?',
    [username]
  );

  if (!user || user.password !== password) {
    return { success: false, message: 'Invalid credentials' };
  }

  const sessionId = uuidv4();
  const expiresAt = new Date(Date.now() + 24 * 60 * 60 * 1000); // 24 hours

  sessions.set(sessionId, {
    userId: user.id,
    username: user.username,
    role: user.role,
    expiresAt
  });

  await database.run(
    'INSERT INTO sessions (id, user_id, expires_at) VALUES (?, ?, ?)',
    [sessionId, user.id, expiresAt]
  );

  return { 
    success: true, 
    sessionId, 
    user: { id: user.id, username: user.username, role: user.role, email: user.email }
  };
}

export async function logoutUser(sessionId) {
  sessions.delete(sessionId);
  await database.run('DELETE FROM sessions WHERE id = ?', [sessionId]);
  return { success: true };
}

export function verifySession(sessionId) {
  const session = sessions.get(sessionId);
  
  if (!session) return null;

  if (new Date() > session.expiresAt) {
    sessions.delete(sessionId);
    return null;
  }

  return session;
}

export function authMiddleware(req, res, next) {
  const sessionId = req.headers['x-session-id'] || req.cookies?.sessionId;

  if (!sessionId) {
    return res.status(401).json({ message: 'No session provided' });
  }

  const session = verifySession(sessionId);

  if (!session) {
    return res.status(401).json({ message: 'Invalid or expired session' });
  }

  req.user = session;
  next();
}

export function roleMiddleware(allowedRoles) {
  return (req, res, next) => {
    if (!allowedRoles.includes(req.user.role)) {
      return res.status(403).json({ message: 'Access denied. Insufficient permissions.' });
    }
    next();
  };
}
