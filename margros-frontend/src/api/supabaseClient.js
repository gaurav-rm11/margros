import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "https://isjvlqbqsfaufnsmtign.supabase.co";
const supabaseAnonKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImlzanZscWJxc2ZhdWZuc210aWduIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Njk4MzE1NTYsImV4cCI6MjA4NTQwNzU1Nn0.sRbaHvn6uySxhZvxzR3TS65PJc20sJWJ9n2TCcsc7No";

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
