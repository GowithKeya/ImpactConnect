import React from 'react';
import { useAuth } from '../context/AuthContext';
import { Navigate } from 'react-router-dom';
import { SignInPage } from '../components/ui/sign-in';

export const LoginPage: React.FC = () => {
  const { user, profile, signInWithGoogle } = useAuth();

  if (user && profile) {
    if (profile.role === 'ngo') return <Navigate to="/ngo-dashboard" />;
    if (profile.role === 'volunteer') return <Navigate to="/volunteer-dashboard" />;
    if (profile.role === 'pending') return <Navigate to="/role-selection" />;
  }

  const handleSignIn = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    alert("Please use 'Continue with Google' for this demo.");
  };

  return (
    <div className="bg-background text-foreground">
      <SignInPage
        title={<span className="font-light text-foreground tracking-tighter">ImpactConnect</span>}
        description="Sign in to coordinate volunteers or find tasks."
        heroImageSrc="https://images.unsplash.com/photo-1642615835477-d303d7dc9ee9?w=2160&q=80"
        onSignIn={handleSignIn}
        onGoogleSignIn={signInWithGoogle}
        onResetPassword={() => alert("Reset Password clicked")}
        onCreateAccount={signInWithGoogle}
      />
    </div>
  );
};
