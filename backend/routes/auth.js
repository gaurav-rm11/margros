import express from 'express';
import { body, validationResult } from 'express-validator';
import { supabase, supabaseAdmin } from '../config/supabase.js';
import { verifyUserToken } from '../middleware/auth.js';

const router = express.Router();

// Validation middleware
const validateSignup = [
  body('email').isEmail().normalizeEmail(),
  body('password').isLength({ min: 6 }),
  body('full_name').trim().notEmpty(),
  body('user_type').isIn(['restaurant_owner', 'service_provider']),
];

const validateLogin = [
  body('email').isEmail().normalizeEmail(),
  body('password').notEmpty(),
];

// SIGNUP - Restaurant Owner or Service Provider
router.post('/signup', validateSignup, async (req, res) => {
  try {
    // Validate request
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { email, password, full_name, user_type, phone, business_name, service_type } = req.body;

    // Create auth user in Supabase
    const { data: authData, error: authError } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          full_name,
          user_type,
          phone,
          business_name,
          service_type,
        }
      }
    });

    if (authError) {
      console.error('Signup error:', authError);
      return res.status(400).json({ 
        error: authError.message 
      });
    }

    // Profile is created automatically by database trigger
    // Get the created profile
    const { data: profile, error: profileError } = await supabaseAdmin
      .from('profiles')
      .select('*')
      .eq('id', authData.user.id)
      .single();

    if (profileError) {
      console.error('Profile fetch error:', profileError);
    }

    res.status(201).json({
      message: 'Account created successfully',
      user: {
        id: authData.user.id,
        email: authData.user.email,
        user_type
      },
      profile,
      session: authData.session
    });

  } catch (error) {
    console.error('Signup error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// LOGIN - Restaurant Owner or Service Provider
router.post('/login', validateLogin, async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { email, password } = req.body;

    // Authenticate with Supabase
    const { data: authData, error: authError } = await supabase.auth.signInWithPassword({
      email,
      password
    });

    if (authError) {
      return res.status(401).json({ 
        error: 'Invalid credentials'
      });
    }

    // Get user profile
    const { data: profile, error: profileError } = await supabaseAdmin
      .from('profiles')
      .select('*')
      .eq('id', authData.user.id)
      .single();

    if (profileError) {
      console.error('Profile fetch error:', profileError);
      return res.status(500).json({ error: 'Failed to fetch profile' });
    }

    // Get additional data based on user type
    let additionalData = null;

    if (profile.user_type === 'restaurant_owner') {
      // Get restaurant(s)
      const { data: restaurants } = await supabaseAdmin
        .from('restaurants')
        .select('*')
        .eq('owner_id', profile.id);
      
      additionalData = { restaurants };
    } else if (profile.user_type === 'service_provider') {
      // Get provider profile
      const { data: providerProfile } = await supabaseAdmin
        .from('provider_profiles')
        .select('*')
        .eq('profile_id', profile.id)
        .single();
      
      additionalData = { provider_profile: providerProfile };
    }

    res.json({
      message: 'Login successful',
      user: authData.user,
      profile,
      session: authData.session,
      ...additionalData
    });

  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// LOGOUT
router.post('/logout', verifyUserToken, async (req, res) => {
  try {
    const { error } = await supabase.auth.signOut();
    
    if (error) {
      return res.status(400).json({ error: error.message });
    }

    res.json({ message: 'Logged out successfully' });
  } catch (error) {
    console.error('Logout error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// GET CURRENT USER
router.get('/me', verifyUserToken, async (req, res) => {
  try {
    res.json({
      user: req.user,
      profile: req.profile
    });
  } catch (error) {
    console.error('Get user error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// UPDATE PROFILE
router.put('/profile', verifyUserToken, async (req, res) => {
  try {
    const { full_name, phone, headline, bio, profile_picture_url } = req.body;

    const { data, error } = await supabaseAdmin
      .from('profiles')
      .update({
        full_name,
        phone,
        headline,
        bio,
        profile_picture_url,
        updated_at: new Date().toISOString()
      })
      .eq('id', req.user.id)
      .select()
      .single();

    if (error) {
      return res.status(400).json({ error: error.message });
    }

    res.json({
      message: 'Profile updated successfully',
      profile: data
    });

  } catch (error) {
    console.error('Update profile error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// REFRESH TOKEN
router.post('/refresh', async (req, res) => {
  try {
    const { refresh_token } = req.body;

    if (!refresh_token) {
      return res.status(400).json({ error: 'Refresh token required' });
    }

    const { data, error } = await supabase.auth.refreshSession({
      refresh_token
    });

    if (error) {
      return res.status(401).json({ error: 'Invalid refresh token' });
    }

    res.json({
      session: data.session
    });

  } catch (error) {
    console.error('Refresh token error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

export default router;