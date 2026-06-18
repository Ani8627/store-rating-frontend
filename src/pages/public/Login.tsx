import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Link } from 'react-router-dom';
import { useAuth, useToast } from '@/store';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';

const loginSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(1, 'Password is required'), // Mock doesn't really check password
});

type LoginFormValues = z.infer<typeof loginSchema>;

export function Login() {
  const { login, isLoading } = useAuth();
  const { toast } = useToast();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (data: LoginFormValues) => {
    try {
      await login(data.email);
      toast('Successfully logged in!', 'success');
    } catch (error) {
      toast('Login failed. Ensure the email exists (e.g., admin@rating.com)', 'error');
    }
  };

  return (
    <div>
      <h1 className="text-3xl font-bold tracking-tight mb-2">Welcome back</h1>
      <p className="text-muted-foreground mb-8">Enter your credentials to access your account.</p>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div>
          <label className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 mb-2 block">
            Email
          </label>
          <Input 
            type="email" 
            placeholder="admin@rating.com" 
            {...register('email')} 
          />
          {errors.email && (
            <p className="text-sm text-destructive mt-1">{errors.email.message}</p>
          )}
        </div>

        <div>
          <label className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 mb-2 block">
            Password
          </label>
          <Input 
            type="password" 
            placeholder="••••••••" 
            {...register('password')} 
          />
          {errors.password && (
            <p className="text-sm text-destructive mt-1">{errors.password.message}</p>
          )}
        </div>

        <Button type="submit" className="w-full" disabled={isLoading}>
          {isLoading ? 'Signing in...' : 'Sign In'}
        </Button>
      </form>

      <p className="text-center text-sm text-muted-foreground mt-6">
        Don't have an account?{' '}
        <Link to="/register" className="text-primary hover:underline underline-offset-4">
          Sign up
        </Link>
      </p>

      <div className="mt-8 p-4 bg-secondary rounded-lg text-xs text-muted-foreground">
        <p className="font-semibold mb-2">Mock Accounts:</p>
        <ul className="list-disc list-inside space-y-1">
          <li>Admin: admin@rating.com</li>
          <li>Store Owner: owner1@rating.com</li>
          <li>User: user1@rating.com</li>
          <li>Password: (anything)</li>
        </ul>
      </div>
    </div>
  );
}
