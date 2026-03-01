import { useEffect, useState } from "react";
import { supabase } from "./api/supabaseClient";
import { Navigate } from "react-router-dom";
import Landing from "./Pages/Landing";

export default function RootRedirect() {
  const [session, setSession] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session);
      setLoading(false);
    });
  }, []);

  if (loading) return null;

  if (session) return <Navigate to="/home" />;

  return <Landing />;
}
