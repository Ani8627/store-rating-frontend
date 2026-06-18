import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Link, useNavigate } from 'react-router-dom';
import { useToast } from '@/store';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Role, User } from '@/types';
import { getStorageItem, setStorageItem } from '@/api/mockData';
import { delay } from '@/lib/utils';

const registerSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Invalid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
  role: z.enum(['USER', 'STORE_OWNER']),
});

type RegisterFormValues = z.infer<typeof registerSchema>;

export function Register() {
  const { toast } = useToast();
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = React.useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      role: 'USER',
    }
  });

  const onSubmit = async (data: RegisterFormValues) => {
    setIsLoading(true);
    try {
      await delay(1000); // Simulate API call
      
      const users = getStorageItem<User[]>('users', []);
      if (users.some(u => u.email === data.email)) {
        throw new Error('Email already exists');
      }

      const newUser: User = {
        id: `user-${Date.now()}`,
        name: data.name,
        email: data.email,
        role: data.role as Role,
        createdAt: new Date().toISOString(),
        avatarUrl: `https://i.pravatar.cc/150?u=${data.email}`
      };

      setStorageItem('users', [...users, newUser]);
      toast('Registration successful! Please sign in.', 'success');
      navigate('/login');
    } catch (error: any) {
      toast(error.message || 'Registration failed', 'error');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div>
      <h1 className="text-3xl font-bold tracking-tight mb-2">Create an account</h1>
      <p className="text-muted-foreground mb-8">Join our platform to rate or manage stores.</p>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div>
          <label className="text-sm font-medium leading-none mb-2 block">Name</label>
          <Input type="text" placeholder="John Doe" {...register('name')} />
          {errors.name && <p className="text-sm text-destructive mt-1">{errors.name.message}</p>}
        </div>

        <div>
          <label className="text-sm font-medium leading-none mb-2 block">Email</label>
          <Input type="email" placeholder="john@example.com" {...register('email')} />
          {errors.email && <p className="text-sm text-destructive mt-1">{errors.email.message}</p>}
        </div>

        <div>
          <label className="text-sm font-medium leading-none mb-2 block">Password</label>
          <Input type="password" placeholder="••••••••" {...register('password')} />
          {errors.password && <p className="text-sm text-destructive mt-1">{errors.password.message}</p>}
        </div>

        <div>
          <label className="text-sm font-medium leading-none mb-2 block">I am a...</label>
          <select 
            {...register('role')}
            className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <option value="USER">User (I want to rate stores)</option>
            <option value="STORE_OWNER">Store Owner (I want to list my store)</option>
          </select>
          {errors.role && <p className="text-sm text-destructive mt-1">{errors.role.message}</p>}
        </div>

        <Button type="submit" className="w-full mt-4" disabled={isLoading}>
          {isLoading ? 'Creating account...' : 'Create Account'}
        </Button>
      </form>

      <p className="text-center text-sm text-muted-foreground mt-6">
        Already have an account?{' '}
        <Link to="/login" className="text-primary hover:underline underline-offset-4">
          Sign in
        </Link>
      </p>
    </div>
  );
}
