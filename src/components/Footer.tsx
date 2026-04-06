import React from 'react';
import { Link } from 'react-router-dom';

export const Footer: React.FC = () => {
  return (
    <footer className='bg-background/80 backdrop-blur-md border-t border-border mt-auto'>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-xl font-bold mb-4">ImpactConnect</h3>
            <p className="text-muted-foreground">
              Data-Driven Volunteer Coordination for Social Impact.
            </p>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Working of App</h4>
            <ul className="space-y-2 text-muted-foreground">
              <li><Link to="/how-it-works" className="hover:text-primary transition-colors">How it Works</Link></li>
              <li><span className="cursor-default">For NGOs</span></li>
              <li><span className="cursor-default">For Volunteers</span></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">About the App</h4>
            <ul className="space-y-2 text-muted-foreground">
              <li><Link to="/about" className="hover:text-primary transition-colors">About Us</Link></li>
              <li><Link to="/our-mission" className="hover:text-primary transition-colors">Our Mission</Link></li>
              <li><Link to="/how-it-works" className="hover:text-primary transition-colors">How it Works</Link></li>
              <li><Link to="/contact" className="hover:text-primary transition-colors">Contact</Link></li>
            </ul>
          </div>
        </div>
        <div className="mt-12 pt-8 border-t border-border text-center text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} ImpactConnect. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};
