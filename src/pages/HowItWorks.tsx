import React from 'react';

export const HowItWorks: React.FC = () => {
  return (
    <div className="min-h-screen bg-background py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto space-y-12">
        <h1 className="text-4xl font-bold tracking-tight text-foreground">How It Works</h1>
        
        <div className="grid md:grid-cols-2 gap-12">
          <section className="space-y-4">
            <div className="w-12 h-12 bg-primary/10 text-primary rounded-xl flex items-center justify-center text-xl font-bold">1</div>
            <h2 className="text-2xl font-semibold">For Volunteers</h2>
            <p className="text-muted-foreground">
              Sign up, browse available tasks from various NGOs, and apply to help where your skills are needed most. Track your impact and connect with like-minded individuals.
            </p>
          </section>
          
          <section className="space-y-4">
            <div className="w-12 h-12 bg-primary/10 text-primary rounded-xl flex items-center justify-center text-xl font-bold">2</div>
            <h2 className="text-2xl font-semibold">For NGOs</h2>
            <p className="text-muted-foreground">
              Create an account, post tasks or events, and manage volunteer applications seamlessly through our dashboard. Find the right talent for your specific needs.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
};
