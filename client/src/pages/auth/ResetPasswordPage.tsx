import { useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AlertCircle, Eye, EyeOff } from "lucide-react";
import { AuthLayout } from "@/layouts/AuthLayout";
import { Input } from "@/components/ui/FormControls";
import { Button } from "@/components/ui/Button";
import { resetPasswordSchema, type ResetPasswordFormValues } from "@/validations/schemas";
import { useAuth } from "@/contexts/AuthContext";
import { useToast } from "@/contexts/ToastContext";

export function ResetPasswordPage() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { resetPassword } = useAuth();
  const { toast } = useToast();
  const [token, setToken] = useState(searchParams.get("token") || "");
  const [showPassword, setShowPassword] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ResetPasswordFormValues>({
    resolver: zodResolver(resetPasswordSchema),
  });

  const onSubmit = async (values: ResetPasswordFormValues) => {
    setServerError(null);
    if (!token.trim()) {
      setServerError("A valid password reset token is required. Request one from Forgot Password.");
      return;
    }
    const { error } = await resetPassword(token.trim(), values.password);
    if (error) {
      setServerError(error);
      return;
    }
    toast({
      title: "Password updated",
      description: "You can now sign in with your new password.",
      variant: "success",
    });
    navigate("/signin");
  };

  return (
    <AuthLayout
      title="Set a new password"
      subtitle="Choose a strong password to protect your Brandora AI workspace."
    >
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
        {serverError && (
          <div className="flex items-start gap-2.5 rounded-control border border-[#EF4444]/35 bg-[#EF4444]/10 p-3 text-xs text-[#B91C1C] dark:text-[#FCA5A5]">
            <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
            <span>{serverError}</span>
          </div>
        )}

        <Input
          label="Reset Token"
          value={token}
          onChange={(e) => setToken(e.target.value)}
          placeholder="Paste reset token from recovery link"
        />

        <Input
          label="New Password"
          type={showPassword ? "text" : "password"}
          placeholder="At least 8 characters with a number"
          error={errors.password?.message}
          rightSlot={
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              aria-label={showPassword ? "Hide password" : "Show password"}
              className="text-[#77738B] hover:text-[#242137] dark:hover:text-white"
            >
              {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
          }
          {...register("password")}
        />

        <Input
          label="Confirm New Password"
          type={showPassword ? "text" : "password"}
          placeholder="Re-enter your new password"
          error={errors.confirmPassword?.message}
          {...register("confirmPassword")}
        />

        <Button type="submit" className="w-full" size="lg" isLoading={isSubmitting}>
          Update Password
        </Button>

        <p className="text-center text-xs text-[#77738B]">
          Remembered your password?{" "}
          <Link to="/signin" className="font-semibold text-[#635BFF] hover:underline">
            Sign in
          </Link>
        </p>
      </form>
    </AuthLayout>
  );
}
