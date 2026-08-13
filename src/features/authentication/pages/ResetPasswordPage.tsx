import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Lock, Eye, EyeOff, CheckCircle2, Check, X } from 'lucide-react';
import { toast } from 'sonner';
import { motion, AnimatePresence } from 'framer-motion';

import { authApi } from '../../../services/mock/auth.api';
import { Button } from '../../../components/ui/button';
import { Input } from '../../../components/ui/input';
import { Logo } from '../../../components/layout/Logo';

const resetPasswordSchema = z
  .object({
    password: z
      .string()
      .min(8, 'Password must be at least 8 characters long')
      .regex(/[A-Z]/, 'Password must contain at least one uppercase letter')
      .regex(/[a-z]/, 'Password must contain at least one lowercase letter')
      .regex(/[0-9]/, 'Password must contain at least one number')
      .regex(/[^A-Za-z0-9]/, 'Password must contain at least one special character'),
    confirmPassword: z.string().min(1, 'Confirm password is required'),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords don't match",
    path: ['confirmPassword'],
  });

type ResetPasswordValues = z.infer<typeof resetPasswordSchema>;

export const ResetPasswordPage: React.FC = () => {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  // Score states for password strength
  const [strengthScore, setStrengthScore] = useState(0);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<ResetPasswordValues>({
    resolver: zodResolver(resetPasswordSchema),
    defaultValues: {
      password: '',
      confirmPassword: '',
    },
  });

  const passwordValue = watch('password', '');

  // Calculate password strength dynamically
  useEffect(() => {
    let score = 0;
    if (passwordValue.length >= 8) score++;
    if (/[A-Z]/.test(passwordValue)) score++;
    if (/[a-z]/.test(passwordValue)) score++;
    if (/[0-9]/.test(passwordValue)) score++;
    if (/[^A-Za-z0-9]/.test(passwordValue)) score++;
    setStrengthScore(score);
  }, [passwordValue]);

  const onSubmit = async (data: ResetPasswordValues) => {
    setIsSubmitting(true);
    try {
      await authApi.resetPassword(data.password);
      setIsSuccess(true);
      toast.success('Password updated successfully!');
    } catch (error: any) {
      toast.error(error.message || 'Failed to reset password.');
    } finally {
      setIsSubmitting(false);
    }
  };

  // Get color and labels for strength indicator
  const getStrengthMeta = () => {
    switch (strengthScore) {
      case 0:
      case 1:
        return { label: 'Very Weak', color: 'bg-danger', text: 'text-danger' };
      case 2:
        return { label: 'Weak', color: 'bg-orange-500', text: 'text-orange-500' };
      case 3:
        return { label: 'Medium', color: 'bg-yellow-500', text: 'text-yellow-500' };
      case 4:
        return { label: 'Strong', color: 'bg-primary-light', text: 'text-primary' };
      case 5:
        return { label: 'Excellent', color: 'bg-success', text: 'text-success' };
      default:
        return { label: 'Weak', color: 'bg-danger', text: 'text-danger' };
    }
  };

  const strengthMeta = getStrengthMeta();

  const rulesList = [
    { label: 'Minimum 8 characters', met: passwordValue.length >= 8 },
    { label: 'One uppercase letter', met: /[A-Z]/.test(passwordValue) },
    { label: 'One lowercase letter', met: /[a-z]/.test(passwordValue) },
    { label: 'One number digit', met: /[0-9]/.test(passwordValue) },
    { label: 'One special symbol (!@#$ etc)', met: /[^A-Za-z0-9]/.test(passwordValue) },
  ];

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
          {!isSuccess ? (
            <motion.div
              key="reset-form"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
              className="flex flex-col gap-6"
            >
              <div className="flex flex-col items-center md:items-start text-center md:text-left">
                <h2 className="text-2xl font-extrabold text-textColor tracking-tight">
                  Reset Password
                </h2>
                <p className="text-xs font-semibold text-textColor-muted mt-2">
                  Choose a robust password to guarantee POS terminal security.
                </p>
              </div>

              <form
                onSubmit={handleSubmit(onSubmit)}
                className="flex flex-col gap-5 bg-white p-6 md:p-8 rounded-3xl border border-primary/10 shadow-premium"
              >
                <Input
                  label="New Password"
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Enter new password"
                  leftIcon={<Lock className="w-4 h-4 text-textColor-light" />}
                  error={errors.password?.message}
                  disabled={isSubmitting}
                  rightIcon={
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="p-1 rounded hover:bg-primary/5 text-textColor-muted hover:text-primary outline-none transition-colors"
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  }
                  {...register('password')}
                />

                {/* Password Strength Indicator */}
                {passwordValue.length > 0 && (
                  <div className="flex flex-col gap-2 p-3 bg-[#FFF8F2]/30 rounded-2xl border border-primary/5">
                    <div className="flex justify-between items-center text-[10px] font-extrabold">
                      <span className="text-textColor-muted uppercase tracking-wider">Strength:</span>
                      <span className={`${strengthMeta.text} uppercase tracking-wider`}>
                        {strengthMeta.label}
                      </span>
                    </div>
                    {/* Strengths bar */}
                    <div className="h-1.5 w-full bg-primary/5 rounded-full overflow-hidden flex gap-0.5">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <div
                          key={i}
                          className={`h-full flex-1 transition-all duration-300 ${
                            i < strengthScore ? strengthMeta.color : 'bg-primary/5'
                          }`}
                        />
                      ))}
                    </div>
                    {/* Rule indicators */}
                    <ul className="grid grid-cols-2 gap-x-2 gap-y-1.5 mt-1.5">
                      {rulesList.map((rule, idx) => (
                        <li key={idx} className="flex items-center gap-1.5 text-[9px] font-bold text-textColor-muted">
                          {rule.met ? (
                            <span className="w-3.5 h-3.5 rounded-full bg-success/15 text-success flex items-center justify-center">
                              <Check className="w-2.5 h-2.5" />
                            </span>
                          ) : (
                            <span className="w-3.5 h-3.5 rounded-full bg-primary/5 text-textColor-light flex items-center justify-center">
                              <X className="w-2.5 h-2.5" />
                            </span>
                          )}
                          <span className={rule.met ? 'text-textColor/75' : ''}>{rule.label}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <Input
                  label="Confirm Password"
                  type={showConfirmPassword ? 'text' : 'password'}
                  placeholder="Repeat new password"
                  leftIcon={<Lock className="w-4 h-4 text-textColor-light" />}
                  error={errors.confirmPassword?.message}
                  disabled={isSubmitting}
                  rightIcon={
                    <button
                      type="button"
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                      className="p-1 rounded hover:bg-primary/5 text-textColor-muted hover:text-primary outline-none transition-colors"
                    >
                      {showConfirmPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  }
                  {...register('confirmPassword')}
                />

                <Button
                  type="submit"
                  variant="primary"
                  size="lg"
                  isLoading={isSubmitting}
                  className="mt-2 w-full text-xs uppercase tracking-wider font-extrabold h-11"
                >
                  Update Password
                </Button>
              </form>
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
              <div className="w-14 h-14 rounded-2xl bg-success/10 text-success flex items-center justify-center animate-bounce">
                <CheckCircle2 className="w-8 h-8" />
              </div>

              <div className="flex flex-col gap-2">
                <h3 className="text-xl font-extrabold text-textColor">
                  Password Updated
                </h3>
                <p className="text-xs text-textColor-muted leading-relaxed max-w-xs">
                  Your credentials have been securely updated. You can now use the new password to log in.
                </p>
              </div>

              <Button
                variant="primary"
                size="lg"
                onClick={() => navigate('/login')}
                className="w-full text-xs uppercase tracking-wider font-extrabold h-11"
              >
                Back to Sign In
              </Button>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </div>
  );
};
