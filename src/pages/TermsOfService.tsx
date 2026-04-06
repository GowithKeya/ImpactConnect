import React from 'react';

export const TermsOfService: React.FC = () => {
  return (
    <div className="min-h-screen bg-background py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto space-y-8">
        <h1 className="text-4xl font-bold tracking-tight text-foreground">Terms of Service</h1>
        <div className="prose prose-sm sm:prose lg:prose-lg dark:prose-invert">
          <p>Last updated: April 2026</p>
          <p>
            Welcome to ImpactConnect! These terms and conditions outline the rules and regulations for the use of ImpactConnect's Website.
          </p>
          <h2>Acceptance of Terms</h2>
          <p>
            By accessing this website we assume you accept these terms and conditions. Do not continue to use ImpactConnect if you do not agree to take all of the terms and conditions stated on this page.
          </p>
          <h2>User Accounts</h2>
          <p>
            If you create an account on the website, you are responsible for maintaining the security of your account and you are fully responsible for all activities that occur under the account and any other actions taken in connection with it.
          </p>
          <h2>Prohibited Activities</h2>
          <p>
            You may not access or use the website for any purpose other than that for which we make the website available. The website may not be used in connection with any commercial endeavors except those that are specifically endorsed or approved by us.
          </p>
        </div>
      </div>
    </div>
  );
};
