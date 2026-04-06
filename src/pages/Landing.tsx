import React from 'react';
import { useAuth } from '../context/AuthContext';
import { Navigate } from 'react-router-dom';
import { InfiniteGrid } from '../components/ui/the-infinite-grid';
import { StickyScroll } from '../components/ui/sticky-scroll';

export const Landing: React.FC = () => {
  const { user, profile } = useAuth();

  if (user && profile) {
    if (profile.role === 'ngo') return <Navigate to="/ngo-dashboard" />;
    if (profile.role === 'volunteer') return <Navigate to="/volunteer-dashboard" />;
    if (profile.role === 'pending') return <Navigate to="/role-selection" />;
  }

  return (
    <div className="flex flex-col w-full">
      <InfiniteGrid>
        <StickyScroll />
      </InfiniteGrid>
    </div>
  );
};
