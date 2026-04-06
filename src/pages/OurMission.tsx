import React from 'react';
import { HeartHandshake, Target, Users, ShieldCheck } from 'lucide-react';

const OurMission: React.FC = () => {
  return (
    <div className="min-h-screen bg-background py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto space-y-16">
        <div className="text-center space-y-4">
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-foreground">
            Our Mission
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Empowering social impact through data-driven coordination and meaningful connections.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <div className="bg-card border border-border p-8 rounded-2xl shadow-sm space-y-4">
            <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center">
              <Target className="w-6 h-6 text-primary" />
            </div>
            <h2 className="text-2xl font-bold">Bridging the Gap</h2>
            <p className="text-muted-foreground leading-relaxed">
              Our primary mission is to eliminate the inefficiencies in volunteer coordination. We believe that every skill has a place where it can make a difference, and we aim to find that place for every volunteer.
            </p>
          </div>

          <div className="bg-card border border-border p-8 rounded-2xl shadow-sm space-y-4">
            <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center">
              <HeartHandshake className="w-6 h-6 text-primary" />
            </div>
            <h2 className="text-2xl font-bold">Empowering NGOs</h2>
            <p className="text-muted-foreground leading-relaxed">
              We provide NGOs with the tools they need to reach a wider audience of skilled volunteers, streamlining their operations so they can focus on what matters most: their cause.
            </p>
          </div>

          <div className="bg-card border border-border p-8 rounded-2xl shadow-sm space-y-4">
            <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center">
              <Users className="w-6 h-6 text-primary" />
            </div>
            <h2 className="text-2xl font-bold">Building Community</h2>
            <p className="text-muted-foreground leading-relaxed">
              ImpactConnect is more than just a platform; it's a community of changemakers. We foster a culture of collaboration, transparency, and mutual support.
            </p>
          </div>

          <div className="bg-card border border-border p-8 rounded-2xl shadow-sm space-y-4">
            <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center">
              <ShieldCheck className="w-6 h-6 text-primary" />
            </div>
            <h2 className="text-2xl font-bold">Data-Driven Integrity</h2>
            <p className="text-muted-foreground leading-relaxed">
              By using data and AI responsibly, we ensure that volunteer matching is accurate, fair, and impactful, maintaining the highest standards of integrity in all our interactions.
            </p>
          </div>
        </div>

        <div className="bg-primary/5 border border-primary/10 p-12 rounded-3xl text-center space-y-6">
          <h2 className="text-3xl font-bold">Our Vision for the Future</h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            We envision a world where social impact is not limited by coordination hurdles. A world where every individual can easily contribute their unique talents to the causes they care about, creating a global network of positive change.
          </p>
        </div>
      </div>
    </div>
  );
};

export default OurMission;
