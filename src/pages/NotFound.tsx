import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/Button';

export function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center text-center p-4 bg-background">
      <div className="space-y-6">
        <h1 className="text-9xl font-bold text-primary opacity-20">404</h1>
        <h2 className="text-4xl font-bold tracking-tight">Page Not Found</h2>
        <p className="text-muted-foreground max-w-md mx-auto">
          We can't seem to find the page you're looking for. It might have been removed, had its name changed, or is temporarily unavailable.
        </p>
        <Link to="/">
          <Button size="lg" className="mt-8">Return Home</Button>
        </Link>
      </div>
    </div>
  );
}
