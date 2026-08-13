import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Mail, Lock, Eye, EyeOff, Sparkles, ChefHat } from 'lucide-react';
import { toast } from 'sonner';
import { motion } from 'framer-motion';

import { useAuthStore } from '../store/authStore';
import { authApi, DEMO_CREDENTIALS } from '../../../services/mock/auth.api';
import { Button } from '../../../components/ui/button';
import { Input } from '../../../components/ui/input';
import { Checkbox } from '../../../components/ui/checkbox';
import { Logo } from '../../../components/layout/Logo';

const loginSchema = z.object({
  email: z.string().min(1, 'Email is required').email('Please enter a valid email address'),
  password: z.string().min(8, 'Password must be at least 8 characters'),
  rememberMe: z.boolean().optional(),
});

type LoginFormValues = z.infer<typeof loginSchema>;

export const LoginPage: React.FC = () => {
  const navigate = useNavigate();
  const setSession = useAuthStore((state) => state.setSession);
  
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: '',
      password: '',
      rememberMe: false,
    },
  });

  const onSubmit = async (data: LoginFormValues) => {
    setIsSubmitting(true);
    try {
      const response = await authApi.login(data.email, data.password);
      setSession(response.token, response.user);
      toast.success(`Welcome back, ${response.user.name}!`);
      navigate('/dashboard', { replace: true });
    } catch (error: any) {
      toast.error(error.message || 'Authentication failed. Please check credentials.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleUseDemo = () => {
    setValue('email', DEMO_CREDENTIALS.email, { shouldValidate: true });
    setValue('password', DEMO_CREDENTIALS.password, { shouldValidate: true });
    toast.success('Demo credentials loaded. Press Sign In to continue.');
  };

  return (
    <div className="min-h-screen flex bg-[#FFF8F2] font-sans overflow-hidden">
      
      {/* Left side: Restaurant visual and branding */}
      <div className="hidden lg:flex lg:w-1/2 relative bg-[#1A120C] items-center justify-center p-12 overflow-hidden border-r border-primary/10">
        
        {/* Glow Effects */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
        
        {/* Subtle grid pattern overlay */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-transparent via-black/40 to-black/85" />
        <div className="absolute inset-0 opacity-[0.03] bg-[linear-gradient(to_right,#808080_1px,transparent_1px),linear-gradient(to_bottom,#808080_1px,transparent_1px)] bg-[size:24px_24px]" />

        {/* Branding header */}
        <div className="absolute top-8 left-8 flex items-center gap-2 text-white">
          <Logo iconClassName="bg-white/5 border border-white/10 text-primary" />
        </div>

        {/* Hero Illustration & Content */}
        <div className="relative z-10 max-w-lg text-center flex flex-col items-center">
          
          {/* Chef Hat Glassmorphic Emblem */}
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="w-48 h-48 rounded-3xl glass-panel-dark flex items-center justify-center mb-8 relative border-glow"
          >
            <div className="absolute inset-0 bg-gradient-to-tr from-primary/10 to-primary-light/5 rounded-3xl" />
            <div className="flex flex-col items-center justify-center gap-3">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-primary to-primary-light flex items-center justify-center text-white shadow-premium">
                <ChefHat className="w-9 h-9" />
              </div>
              <span className="text-white/80 font-bold text-xs uppercase tracking-widest leading-none mt-1">
                Kitchen Controller
              </span>
            </div>
          </motion.div>

          <motion.h2 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="text-3xl font-extrabold text-white tracking-tight leading-tight"
          >
            Fine Dining, Orchestrated
          </motion.h2>

          <motion.p
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="text-textColor-light/75 text-sm font-medium mt-4 leading-relaxed max-w-sm"
          >
            A high-fidelity POS workstation designed to manage orders, customize menu items, track staff shifts, and check live occupancy in real time.
          </motion.p>
          
          <motion.div 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="flex items-center gap-2 mt-8 px-4 py-2.5 rounded-2xl border border-white/5 bg-white/5 text-xs font-bold text-primary-light/95"
          >
            <Sparkles className="w-4 h-4 text-primary animate-pulse" />
            <span>Theme-ready layout built for modern kitchens.</span>
          </motion.div>
        </div>
      </div>

      {/* Right side: Login Card Section */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-6 md:p-12">
        <div className="w-full max-w-md flex flex-col gap-6 md:gap-8">
          
          {/* Header Mobile Brand */}
          <div className="flex flex-col gap-2">
            <div className="flex justify-between items-center lg:hidden">
              <Logo />
            </div>
            
            <div className="mt-4 lg:mt-0 flex flex-col">
              <h2 className="text-2xl font-extrabold text-textColor tracking-tight">
                Sign In
              </h2>
              <p className="text-xs font-semibold text-textColor-muted mt-1.5">
                Access your restaurant POS dashboard to manage active shifts.
              </p>
            </div>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-5 bg-white p-6 md:p-8 rounded-3xl border border-primary/10 shadow-premium">
            <Input
              label="Email Address"
              type="email"
              placeholder="admin@dineflow.com"
              leftIcon={<Mail className="w-4 h-4 text-textColor-light" />}
              error={errors.email?.message}
              disabled={isSubmitting}
              {...register('email')}
            />

            <div className="flex flex-col gap-1.5">
              <Input
                label="Password"
                type={showPassword ? 'text' : 'password'}
                placeholder="Enter password"
                leftIcon={<Lock className="w-4 h-4 text-textColor-light" />}
                error={errors.password?.message}
                disabled={isSubmitting}
                rightIcon={
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="p-1 rounded hover:bg-primary/5 text-textColor-muted hover:text-primary outline-none select-none transition-colors"
                  >
                    {showPassword ? (
                      <EyeOff className="w-4 h-4" />
                    ) : (
                      <Eye className="w-4 h-4" />
                    )}
                  </button>
                }
                {...register('password')}
              />
            </div>

            <div className="flex items-center justify-between mt-1 text-xs select-none">
              <Checkbox
                label="Remember Me"
                {...register('rememberMe')}
                disabled={isSubmitting}
              />
              <Link
                to="/forgot-password"
                className="font-bold text-primary hover:text-primary-dark transition-colors duration-200 outline-none"
              >
                Forgot Password?
              </Link>
            </div>

            <Button
              type="submit"
              variant="primary"
              size="lg"
              isLoading={isSubmitting}
              className="mt-2 w-full text-xs uppercase tracking-wider font-extrabold h-11"
            >
              Sign In to POS
            </Button>
          </form>

          {/* Autofill Demo Action */}
          <div className="flex flex-col gap-3 p-4 border border-primary/10 bg-white rounded-2xl shadow-premium">
            <div className="flex justify-between items-center">
              <span className="text-[10px] font-extrabold text-textColor-muted uppercase tracking-wider">
                Reviewer Access
              </span>
              <button
                type="button"
                onClick={handleUseDemo}
                className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-primary/10 text-primary hover:bg-primary/20 text-[10px] font-extrabold uppercase tracking-wider outline-none transition-colors duration-150"
              >
                <Sparkles className="w-3.5 h-3.5 fill-current" />
                Use Demo Account
              </button>
            </div>
            <p className="text-[11px] text-textColor-muted font-medium leading-relaxed">
              Autofills credentials for <strong className="text-textColor">Hari (Owner)</strong>.
            </p>
          </div>

        </div>
      </div>
      
    </div>
  );
};
