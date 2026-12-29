import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ThemeProvider } from "@/contexts/ThemeContext";
import { ToastProvider } from "@/contexts/ToastContext";
import { AuthProvider } from "@/contexts/AuthContext";
import { LandingPage } from "@/pages/LandingPage";
import { SignInPage } from "@/pages/auth/SignInPage";
import { SignUpPage } from "@/pages/auth/SignUpPage";
import { ForgotPasswordPage } from "@/pages/auth/ForgotPasswordPage";
import { ResetPasswordPage } from "@/pages/auth/ResetPasswordPage";
import { DashboardLayout } from "@/layouts/DashboardLayout";
import { OverviewPage } from "@/pages/dashboard/OverviewPage";
import { BrandProfilePage } from "@/pages/dashboard/BrandProfilePage";
import { ProductsPage } from "@/pages/dashboard/ProductsPage";
import { CampaignGeneratorPage } from "@/pages/dashboard/CampaignGeneratorPage";
import { CampaignHistoryPage } from "@/pages/dashboard/CampaignHistoryPage";
import { CampaignDetailPage } from "@/pages/dashboard/CampaignDetailPage";
import { SettingsPage } from "@/pages/dashboard/SettingsPage";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 60_000,
      retry: 1,
    },
  },
});

export function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider>
        <ToastProvider>
          <AuthProvider>
            <BrowserRouter>
              <Routes>
                  {/* Public Routes */}
                  <Route path="/" element={<LandingPage />} />
                  <Route path="/signin" element={<SignInPage />} />
                  <Route path="/signup" element={<SignUpPage />} />
                  <Route path="/forgot-password" element={<ForgotPasswordPage />} />
                  <Route path="/reset-password" element={<ResetPasswordPage />} />

                  {/* Protected Workspace Routes */}
                  <Route path="/app" element={<DashboardLayout />}>
                    <Route index element={<OverviewPage />} />
                    <Route path="brand" element={<BrandProfilePage />} />
                    <Route path="products" element={<ProductsPage />} />
                    <Route path="generator" element={<CampaignGeneratorPage />} />
                    <Route path="campaigns" element={<CampaignHistoryPage />} />
                    <Route path="campaigns/:id" element={<CampaignDetailPage />} />
                    <Route path="settings" element={<SettingsPage />} />
                  </Route>

                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </BrowserRouter>
          </AuthProvider>
        </ToastProvider>
      </ThemeProvider>
    </QueryClientProvider>
  );
}

export default App;
