import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Mail, CheckCircle2, ArrowLeft } from 'lucide-react';
import { toast } from 'sonner';
import { motion, AnimatePresence } from 'framer-motion';

import { authApi } from '../../../services/mock/auth.api';
import { Button } from '../../../components/ui/button';
import { Input } from '../../../components/ui/input';
import { Logo } from '../../../components/layout/Logo';

const forgotPasswordSchema = z.object({
  email: z.string().min(1, 'Email is required').email('Please enter a valid email address'),
});

type ForgotPasswordValues = z.infer<typeof forgotPasswordSchema>;

export const ForgotPasswordPage: React.FC = () => {
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedEmail, setSubmittedEmail] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ForgotPasswordValues>({
    resolver: zodResolver(forgotPasswordSchema),
    defaultValues: {
      email: '',
    },
  });

  const onSubmit = async (data: ForgotPasswordValues) => {
    setIsSubmitting(true);
    try {
      await authApi.forgotPassword(data.email);
      setSubmittedEmail(data.email);
      toast.success('Reset link dispatched successfully!');
    } catch (error: any) {
      toast.error(error.message || 'Failed to request password reset.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FFF8F2] items-center justify-center p-6 md:p-12 font-sans select-none">
      
      {/* Absolute Logo */}
      <div className="absolute top-8 left-8 hidden md:block">
        <Logo />
      </div>

      <div className="w-full max-w-md flex flex-col gap-6 md:gap-8">
        
        {/* Brand header on Mobile */}
        <div className="md:hidden flex justify-center mb-2">
          <Logo />
        </div>

        <AnimatePresence mode="wait">
          {!submittedEmail ? (
            <motion.div
              key="forgot-password-form"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
              className="flex flex-col gap-6"
            >
              <div className="flex flex-col items-center md:items-start text-center md:text-left">
                <h2 className="text-2xl font-extrabold text-textColor tracking-tight">
                  Forgot Password
                </h2>
                <p className="text-xs font-semibold text-textColor-muted mt-2">
                  Enter your email address and we'll send you instructions to reset your password.
                </p>
              </div>

              <form
                onSubmit={handleSubmit(onSubmit)}
                className="flex flex-col gap-5 bg-white p-6 md:p-8 rounded-3xl border border-primary/10 shadow-premium"
              >
                <Input
                  label="Email Address"
                  type="email"
                  placeholder="name@restaurant.com"
                  leftIcon={<Mail className="w-4 h-4 text-textColor-light" />}
                  error={errors.email?.message}
                  disabled={isSubmitting}
                  {...register('email')}
                />

                <Button
                  type="submit"
                  variant="primary"
                  size="lg"
                  isLoading={isSubmitting}
                  className="mt-2 w-full text-xs uppercase tracking-wider font-extrabold h-11"
                >
                  Send Reset Link
                </Button>
              </form>

              <div className="flex justify-center mt-1">
                <Link
                  to="/login"
                  className="inline-flex items-center gap-2 text-xs font-bold text-textColor hover:text-primary transition-colors outline-none"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>Back to Sign In</span>
                </Link>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="success-card"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
              className="bg-white p-6 md:p-8 rounded-3xl border border-primary/10 shadow-premium flex flex-col items-center text-center gap-6"
            >
              <div className="w-14 h-14 rounded-2xl bg-success/10 text-success flex items-center justify-center">
                <CheckCircle2 className="w-8 h-8" />
              </div>

              <div className="flex flex-col gap-2">
                <h3 className="text-xl font-extrabold text-textColor">
                  Check your inbox
                </h3>
                <p className="text-xs text-textColor-muted leading-relaxed max-w-xs">
                  We have sent a simulated password reset link to:
                  <span className="block font-bold text-textColor mt-1">{submittedEmail}</span>
                </p>
              </div>

              <div className="flex flex-col gap-2.5 w-full">
                <Button
                  variant="primary"
                  size="lg"
                  onClick={() => navigate('/login')}
                  className="w-full text-xs uppercase tracking-wider font-extrabold h-11"
                >
                  Back to Sign In
                </Button>
                
                {/* Simulated Reset Trigger Link */}
                <Button
                  variant="outline"
                  size="lg"
                  onClick={() => navigate('/reset-password')}
                  className="w-full text-xs uppercase tracking-wider font-extrabold h-11 border-dashed hover:bg-primary/5"
                >
                  Proceed to Reset Screen (Mock)
                </Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </div>
  );
};
