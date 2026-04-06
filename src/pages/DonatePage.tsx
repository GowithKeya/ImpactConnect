import React from 'react';
import { Heart } from 'lucide-react';

export const DonatePage: React.FC = () => {
  return (
    <div className="min-h-screen bg-background py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto text-center space-y-8">
        <div className="w-24 h-24 bg-rose-500/10 rounded-full flex items-center justify-center mx-auto">
          <Heart className="w-12 h-12 text-rose-500" />
        </div>
        <h1 className="text-4xl font-bold tracking-tight text-foreground">Support Our Mission</h1>
        <p className="text-lg text-muted-foreground">
          Your donations help us keep ImpactConnect running and allow us to support more NGOs and volunteers worldwide. Every contribution makes a difference.
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
          {[10, 25, 50].map((amount) => (
            <button key={amount} className="p-8 border border-border rounded-2xl hover:border-primary hover:bg-primary/5 transition-all group">
              <h3 className="text-3xl font-bold text-foreground group-hover:text-primary transition-colors">${amount}</h3>
              <p className="text-sm text-muted-foreground mt-2">One-time donation</p>
            </button>
          ))}
        </div>
        
        <div className="pt-8">
          <button className="px-8 py-3 bg-primary text-primary-foreground font-semibold rounded-full hover:bg-primary/90 transition-all shadow-md hover:shadow-lg">
            Donate Custom Amount
          </button>
        </div>
      </div>
    </div>
  );
};
