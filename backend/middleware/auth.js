import jwt from 'jsonwebtoken';
import { supabaseAdmin } from '../config/supabase.js';

// Verify JWT token for admin users
export const verifyAdminToken = async (req, res, next) => {
  try {
    const token = req.headers.authorization?.replace('Bearer ', '');
    
    if (!token) {
      return res.status(401).json({ error: 'No token provided' });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    
    // Verify admin still exists and is active
    const { data: admin, error } = await supabaseAdmin
      .from('admin_users')
      .select('*')
      .eq('id', decoded.admin_id)
      .eq('is_active', true)
      .single();

    if (error || !admin) {
      return res.status(401).json({ error: 'Invalid or expired token' });
    }

    req.admin = admin;
    next();
  } catch (error) {
    console.error('Admin token verification error:', error);
    return res.status(401).json({ error: 'Invalid token' });
  }
};

// Verify Supabase user token
export const verifyUserToken = async (req, res, next) => {
  try {
    const token = req.headers.authorization?.replace('Bearer ', '');
    
    if (!token) {
      return res.status(401).json({ error: 'No token provided' });
    }

    // Verify token with Supabase
    const { data: { user }, error } = await supabaseAdmin.auth.getUser(token);

    if (error || !user) {
      return res.status(401).json({ error: 'Invalid or expired token' });
    }

    // Get user profile
    const { data: profile } = await supabaseAdmin
      .from('profiles')
      .select('*')
      .eq('id', user.id)
      .single();

    req.user = user;
    req.profile = profile;
    next();
  } catch (error) {
    console.error('User token verification error:', error);
    return res.status(401).json({ error: 'Invalid token' });
  }
};

// Check if user has specific role
export const requireRole = (allowedRoles) => {
  return (req, res, next) => {
    if (!req.profile) {
      return res.status(401).json({ error: 'Unauthorized' });
    }

    if (!allowedRoles.includes(req.profile.user_type)) {
      return res.status(403).json({ 
        error: 'Forbidden',
        message: 'You do not have permission to access this resource'
      });
    }

    next();
  };
};

// Check admin level
export const requireAdminLevel = (minLevel) => {
  const levels = { 'moderator': 1, 'admin': 2, 'super_admin': 3 };
  
  return (req, res, next) => {
    if (!req.admin) {
      return res.status(401).json({ error: 'Unauthorized' });
    }

    if (levels[req.admin.admin_level] < levels[minLevel]) {
      return res.status(403).json({ 
        error: 'Forbidden',
        message: 'Insufficient admin privileges'
      });
    }

    next();
  };
};