import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useAuth } from "@/contexts/AuthContext";
import { accountApi, brandsApi, campaignsApi, productsApi } from "@/services/brandoraApi";
import type { BrandProfile, Campaign, Product, UserPreferences, UserProfile } from "@/types";

const DEFAULT_PREFS: UserPreferences = {
  preferredLanguage: "Bilingual Bangla + English",
  defaultPlatform: "Facebook",
  defaultBrandTone: "Friendly",
  defaultAudience: "General",
  defaultContentStyle: "",
  theme: "light",
};

/**
 * Live Workspace Data Hook powered by TanStack Query + Express/MySQL REST APIs.
 */
export function useWorkspaceData() {
  const { user } = useAuth();
  const queryClient = useQueryClient();
  const enabled = Boolean(user);

  const profileQuery = useQuery({
    queryKey: ["profile", user?.id],
    queryFn: accountApi.getProfile,
    enabled,
  });

  const brandsQuery = useQuery({
    queryKey: ["brands", user?.id],
    queryFn: brandsApi.list,
    enabled,
  });

  const productsQuery = useQuery({
    queryKey: ["products", user?.id],
    queryFn: productsApi.list,
    enabled,
  });

  const campaignsQuery = useQuery({
    queryKey: ["campaigns", user?.id],
    queryFn: campaignsApi.list,
    enabled,
  });

  const saveBrandMutation = useMutation({
    mutationFn: async (data: Omit<BrandProfile, "id" | "userId" | "createdAt" | "updatedAt">) => {
      const existing = brandsQuery.data?.[0];
      return existing ? brandsApi.update(existing.id, data) : brandsApi.create(data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["brands", user?.id] });
    },
  });

  const createProductMutation = useMutation({
    mutationFn: productsApi.create,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["products", user?.id] });
    },
  });

  const updateProductMutation = useMutation({
    mutationFn: ({
      id,
      data,
    }: {
      id: string;
      data: Omit<Product, "id" | "userId" | "createdAt" | "updatedAt">;
    }) => productsApi.update(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["products", user?.id] });
    },
  });

  const deleteProductMutation = useMutation({
    mutationFn: productsApi.remove,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["products", user?.id] });
    },
  });

  const saveCampaignMutation = useMutation({
    mutationFn: async ({
      data,
      existingId,
    }: {
      data: Omit<Campaign, "id" | "userId" | "createdAt" | "updatedAt">;
      existingId?: string;
    }) => {
      return existingId ? campaignsApi.update(existingId, data) : campaignsApi.create(data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["campaigns", user?.id] });
    },
  });

  const duplicateCampaignMutation = useMutation({
    mutationFn: campaignsApi.duplicate,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["campaigns", user?.id] });
    },
  });

  const deleteCampaignMutation = useMutation({
    mutationFn: campaignsApi.remove,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["campaigns", user?.id] });
    },
  });

  const updateProfileMutation = useMutation({
    mutationFn: accountApi.updateProfile,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["profile", user?.id] });
    },
  });

  const profile: UserProfile = profileQuery.data
    ? {
        ...profileQuery.data,
        preferences: { ...DEFAULT_PREFS, ...profileQuery.data.preferences },
      }
    : {
        id: user?.id ?? "",
        fullName: user?.fullName ?? "",
        email: user?.email ?? "",
        preferences: DEFAULT_PREFS,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };

  const brand = brandsQuery.data?.[0] ?? null;
  const products = productsQuery.data ?? [];
  const campaigns = campaignsQuery.data ?? [];

  const isLoading =
    profileQuery.isLoading ||
    brandsQuery.isLoading ||
    productsQuery.isLoading ||
    campaignsQuery.isLoading;

  const saveBrand = async (
    data: Omit<BrandProfile, "id" | "userId" | "createdAt" | "updatedAt">
  ): Promise<BrandProfile> => saveBrandMutation.mutateAsync(data);

  const createProduct = async (
    data: Omit<Product, "id" | "userId" | "createdAt" | "updatedAt">
  ): Promise<Product> => createProductMutation.mutateAsync(data);

  const updateProduct = async (
    id: string,
    data: Omit<Product, "id" | "userId" | "createdAt" | "updatedAt">
  ): Promise<void> => {
    await updateProductMutation.mutateAsync({ id, data });
  };

  const deleteProduct = async (id: string): Promise<void> => {
    await deleteProductMutation.mutateAsync(id);
  };

  const saveCampaign = async (
    data: Omit<Campaign, "id" | "userId" | "createdAt" | "updatedAt">,
    existingId?: string
  ): Promise<Campaign> => saveCampaignMutation.mutateAsync({ data, existingId });

  const duplicateCampaign = async (id: string): Promise<Campaign> =>
    duplicateCampaignMutation.mutateAsync(id);

  const deleteCampaign = async (id: string): Promise<void> => {
    await deleteCampaignMutation.mutateAsync(id);
  };

  const updateProfileName = async (fullName: string): Promise<void> => {
    await updateProfileMutation.mutateAsync({ fullName });
  };

  const updatePreferences = async (prefs: Partial<UserPreferences>): Promise<void> => {
    await updateProfileMutation.mutateAsync({ preferences: prefs });
  };

  const uploadImage = async (
    file: File,
    bucket: "product-images" | "brand-logos"
  ): Promise<string> => {
    const uploaded = await accountApi.uploadImage(file, bucket);
    return uploaded.url;
  };

  return {
    isLoading,
    profile,
    brand,
    products,
    campaigns,
    saveBrand,
    createProduct,
    updateProduct,
    deleteProduct,
    saveCampaign,
    duplicateCampaign,
    deleteCampaign,
    updateProfileName,
    updatePreferences,
    uploadImage,
  };
}
