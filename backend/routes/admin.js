// routes/admin.js - Admin Authentication Routes
import express from 'express';
import { body, validationResult } from 'express-validator';
import jwt from 'jsonwebtoken';
import { supabaseAdmin } from '../config/supabase.js';
import { verifyAdminToken, requireAdminLevel } from '../middleware/auth.js';

const router = express.Router();

// Validation
const validateAdminLogin = [
  body('email').isEmail().normalizeEmail(),
  body('password').notEmpty(),
];

// Helper function to verify password with pgcrypto
async function verifyAdminPassword(email, password) {
  try {
    const { data, error } = await supabaseAdmin.rpc('verify_admin_password_direct', {
      admin_email: email,
      admin_password: password
    });

    return !error && data === true;
  } catch (error) {
    console.error('Password verification error:', error);
    return false;
  }
}

// Create the verify_admin_password_direct function if it doesn't exist
// You need to run this SQL in Supabase first:
/*
CREATE OR REPLACE FUNCTION verify_admin_password_direct(admin_email TEXT, admin_password TEXT)
RETURNS BOOLEAN AS $$
DECLARE
  stored_hash TEXT;
  admin_record RECORD;
BEGIN
  SELECT * INTO admin_record
  FROM admin_users
  WHERE email = admin_email AND is_active = TRUE;
  
  IF NOT FOUND THEN
    RETURN FALSE;
  END IF;
  
  stored_hash := admin_record.password_hash;
  
  RETURN stored_hash = crypt(admin_password, stored_hash);
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;
*/

// ADMIN LOGIN
router.post('/login', validateAdminLogin, async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { email, password } = req.body;

    // Get admin user
    const { data: admin, error } = await supabaseAdmin
      .from('admin_users')
      .select('*')
      .eq('email', email)
      .eq('is_active', true)
      .single();

    if (error || !admin) {
      // Don't reveal whether user exists
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    // Verify password using pgcrypto
    const isValidPassword = await verifyAdminPassword(email, password);

    if (!isValidPassword) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    // Update last login
    await supabaseAdmin
      .from('admin_users')
      .update({ last_login: new Date().toISOString() })
      .eq('id', admin.id);

    // Generate JWT token
    const token = jwt.sign(
      { 
        admin_id: admin.id,
        email: admin.email,
        admin_level: admin.admin_level,
        type: 'admin'
      },
      process.env.JWT_SECRET,
      { expiresIn: process.env.ADMIN_TOKEN_EXPIRY || '24h' }
    );

    // Remove password hash from response
    const { password_hash, ...adminData } = admin;

    res.json({
      message: 'Admin login successful',
      token,
      admin: adminData
    });

  } catch (error) {
    console.error('Admin login error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// GET CURRENT ADMIN
router.get('/me', verifyAdminToken, async (req, res) => {
  try {
    const { password_hash, ...adminData } = req.admin;
    res.json({ admin: adminData });
  } catch (error) {
    console.error('Get admin error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// ADMIN LOGOUT (just returns success, token invalidation is client-side)
router.post('/logout', verifyAdminToken, async (req, res) => {
  res.json({ message: 'Admin logged out successfully' });
});

// CREATE NEW ADMIN (Super Admin only)
router.post('/create', 
  verifyAdminToken, 
  requireAdminLevel('super_admin'),
  [
    body('email').isEmail().normalizeEmail(),
    body('password').isLength({ min: 8 }),
    body('full_name').trim().notEmpty(),
    body('admin_level').isIn(['moderator', 'admin', 'super_admin'])
  ],
  async (req, res) => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
      }

      const { email, password, full_name, admin_level } = req.body;

      // Check if email already exists
      const { data: existing } = await supabaseAdmin
        .from('admin_users')
        .select('id')
        .eq('email', email)
        .single();

      if (existing) {
        return res.status(400).json({ error: 'Email already exists' });
      }

      // Insert new admin (password will be hashed by pgcrypto)
      const { data: newAdmin, error } = await supabaseAdmin.rpc('create_admin_user', {
        admin_email: email,
        admin_password: password,
        admin_name: full_name,
        admin_level_param: admin_level,
        created_by_id: req.admin.id
      });

      if (error) {
        console.error('Create admin error:', error);
        return res.status(400).json({ error: 'Failed to create admin' });
      }

      res.status(201).json({
        message: 'Admin created successfully',
        admin: newAdmin
      });

    } catch (error) {
      console.error('Create admin error:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  }
);

// LIST ALL ADMINS (Admin level and above)
router.get('/list', 
  verifyAdminToken, 
  requireAdminLevel('admin'),
  async (req, res) => {
    try {
      const { data: admins, error } = await supabaseAdmin
        .from('admin_users')
        .select('id, email, full_name, admin_level, is_active, last_login, created_at')
        .order('created_at', { ascending: false });

      if (error) {
        return res.status(400).json({ error: error.message });
      }

      res.json({ admins });

    } catch (error) {
      console.error('List admins error:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  }
);

// DASHBOARD STATS (All admins)
router.get('/dashboard/stats', verifyAdminToken, async (req, res) => {
  try {
    // Get counts
    const [
      { count: restaurantCount },
      { count: providerCount },
      { count: jobCount },
      { count: applicationCount }
    ] = await Promise.all([
      supabaseAdmin.from('restaurants').select('*', { count: 'exact', head: true }),
      supabaseAdmin.from('provider_profiles').select('*', { count: 'exact', head: true }),
      supabaseAdmin.from('job_postings').select('*', { count: 'exact', head: true }),
      supabaseAdmin.from('job_applications').select('*', { count: 'exact', head: true })
    ]);

    res.json({
      stats: {
        restaurants: restaurantCount || 0,
        providers: providerCount || 0,
        jobs: jobCount || 0,
        applications: applicationCount || 0
      }
    });

  } catch (error) {
    console.error('Dashboard stats error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

export default router;