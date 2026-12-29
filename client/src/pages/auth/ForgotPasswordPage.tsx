import { useState } from "react";
import { Link } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AlertCircle, ArrowLeft, CheckCircle2 } from "lucide-react";
import { AuthLayout } from "@/layouts/AuthLayout";
import { Input } from "@/components/ui/FormControls";
import { Button } from "@/components/ui/Button";
import { forgotPasswordSchema, type ForgotPasswordFormValues } from "@/validations/schemas";
import { useAuth } from "@/contexts/AuthContext";

export function ForgotPasswordPage() {
  const { requestPasswordReset } = useAuth();
  const [serverError, setServerError] = useState<string | null>(null);
  const [sent, setSent] = useState(false);
  const [devResetToken, setDevResetToken] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ForgotPasswordFormValues>({
    resolver: zodResolver(forgotPasswordSchema),
  });

  const onSubmit = async (values: ForgotPasswordFormValues) => {
    setServerError(null);
    const { error, devResetToken: token } = await requestPasswordReset(values.email);
    if (error) {
      setServerError(error);
      return;
    }
    setDevResetToken(token ?? null);
    setSent(true);
  };

  return (
    <AuthLayout
      title="Reset your password"
      subtitle="Enter your account email to generate a secure password recovery link."
    >
      {sent ? (
        <div className="text-center py-4 space-y-4">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#16A34A]/10 text-[#16A34A]">
            <CheckCircle2 className="h-6 w-6" />
          </div>
          <div className="space-y-1.5">
            <h2 className="text-lg font-semibold text-[#242137] dark:text-white">
              Recovery link created
            </h2>
            <p className="text-sm text-[#77738B] dark:text-[#A5A0BD]">
              If an account exists for that email, a 30-minute reset link has been generated.
            </p>
          </div>
          {devResetToken && (
            <div className="rounded-control border border-[#635BFF]/25 bg-[#635BFF]/5 p-3 text-xs space-y-2">
              <p className="font-semibold text-[#242137] dark:text-white">
                Local Development Reset Link
              </p>
              <Link to={`/reset-password?token=${encodeURIComponent(devResetToken)}`}>
                <Button size="sm" className="w-full">
                  Open Password Reset Form
                </Button>
              </Link>
            </div>
          )}
          <Link to="/signin">
            <Button variant="outline" className="w-full">
              Return to Sign In
            </Button>
          </Link>
        </div>
      ) : (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
          {serverError && (
            <div className="flex items-start gap-2.5 rounded-control border border-[#EF4444]/35 bg-[#EF4444]/10 p-3 text-xs text-[#B91C1C] dark:text-[#FCA5A5]">
              <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
              <span>{serverError}</span>
            </div>
          )}

          <Input
            label="Account Email"
            type="email"
            placeholder="you@yourbrand.com"
            error={errors.email?.message}
            {...register("email")}
          />

          <Button type="submit" className="w-full" size="lg" isLoading={isSubmitting}>
            Generate Reset Link
          </Button>

          <div className="pt-1 text-center">
            <Link
              to="/signin"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#77738B] hover:text-[#635BFF]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Back to Sign In
            </Link>
          </div>
        </form>
      )}
    </AuthLayout>
  );
}
