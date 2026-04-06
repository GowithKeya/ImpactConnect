import React from 'react';
import { Footer } from '../components/Footer';

export const AboutUs: React.FC = () => {
  return (
    <div className="flex flex-col min-h-screen">
      <div className="flex-1 bg-background py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto space-y-16">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h1 className="text-4xl font-bold tracking-tight text-foreground">About ImpactConnect</h1>
              <p className="text-lg text-muted-foreground leading-relaxed">
                ImpactConnect is a platform dedicated to bridging the gap between passionate volunteers and NGOs that need their help. Our mission is to make volunteering accessible, organized, and impactful.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                We believe that everyone has something valuable to contribute, and by connecting the right people with the right opportunities, we can drive meaningful change in our communities.
              </p>
            </div>
            <div className="relative h-96 rounded-2xl overflow-hidden shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1559027615-cd2673675250?w=800&auto=format&fit=crop" 
                alt="Volunteers working together" 
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
            <div className="space-y-4">
              <div className="h-64 rounded-xl overflow-hidden shadow-lg">
                <img 
                  src="https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=600&auto=format&fit=crop" 
                  alt="Community support" 
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="text-xl font-semibold text-foreground">Community Support</h3>
              <p className="text-muted-foreground">Directly assisting local communities with food, shelter, and essential needs.</p>
            </div>
            <div className="space-y-4">
              <div className="h-64 rounded-xl overflow-hidden shadow-lg">
                <img 
                  src="https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=600&auto=format&fit=crop" 
                  alt="Education" 
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="text-xl font-semibold text-foreground">Education & Mentoring</h3>
              <p className="text-muted-foreground">Empowering the next generation through knowledge sharing and skill development.</p>
            </div>
            <div className="space-y-4">
              <div className="h-64 rounded-xl overflow-hidden shadow-lg">
                <img 
                  src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=600&auto=format&fit=crop" 
                  alt="Health" 
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="text-xl font-semibold text-foreground">Health & Wellness</h3>
              <p className="text-muted-foreground">Providing medical assistance and promoting healthy lifestyles in underserved areas.</p>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};
