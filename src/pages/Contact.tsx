import React, { useState } from 'react';

export const Contact: React.FC = () => {
  const [status, setStatus] = useState('');

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // In a real app, you would use a service like Formspree, EmailJS, or a backend API here.
    setStatus('Thank you for your message! We will get back to you soon.');
    (e.target as HTMLFormElement).reset();
  };

  return (
    <div className="min-h-screen bg-background py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-2xl mx-auto space-y-8">
        <h1 className="text-4xl font-bold tracking-tight text-foreground">Contact Us</h1>
        <p className="text-muted-foreground">
          Have questions or feedback? Fill out the form below and we'll be in touch.
          <br/><br/>
          <span className="text-sm italic bg-secondary/50 p-3 rounded-md block">
            <strong>Note on receiving emails:</strong> Since this is a frontend application, emails are not sent automatically. To receive emails from users, you would typically connect this form to a service like <a href="https://formspree.io/" target="_blank" rel="noreferrer" className="text-primary hover:underline">Formspree</a>, <a href="https://www.emailjs.com/" target="_blank" rel="noreferrer" className="text-primary hover:underline">EmailJS</a>, or a custom backend API endpoint that handles email delivery.
          </span>
        </p>
        
        <form onSubmit={handleSubmit} className="space-y-6 bg-card p-6 rounded-xl border border-border">
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-foreground">Name</label>
            <input type="text" id="name" required className="mt-1 block w-full rounded-md border border-border bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary" />
          </div>
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-foreground">Email</label>
            <input type="email" id="email" required className="mt-1 block w-full rounded-md border border-border bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary" />
          </div>
          <div>
            <label htmlFor="message" className="block text-sm font-medium text-foreground">Message</label>
            <textarea id="message" rows={4} required className="mt-1 block w-full rounded-md border border-border bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"></textarea>
          </div>
          <button type="submit" className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-primary-foreground bg-primary hover:bg-primary/90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary">
            Send Message
          </button>
          {status && <p className="text-green-500 text-sm mt-2 text-center font-medium">{status}</p>}
        </form>
      </div>
    </div>
  );
};
