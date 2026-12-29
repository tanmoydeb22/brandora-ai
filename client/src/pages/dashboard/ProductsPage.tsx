import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Plus, Search, Package } from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { Button } from "@/components/ui/Button";
import { Select } from "@/components/ui/FormControls";
import { EmptyState } from "@/components/ui/Feedback";
import { ConfirmationDialog } from "@/components/ui/Modal";
import { ProductCard } from "@/components/products/ProductCard";
import { ProductFormModal } from "@/components/products/ProductFormModal";
import { useWorkspaceData } from "@/hooks/useWorkspaceData";
import { useToast } from "@/contexts/ToastContext";
import type { Product } from "@/types";

export function ProductsPage() {
  const navigate = useNavigate();
  const { products, brand, createProduct, updateProduct, deleteProduct, uploadImage } =
    useWorkspaceData();
  const { toast } = useToast();

  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [sortBy, setSortBy] = useState("newest");
  const [modalOpen, setModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [deletingProduct, setDeletingProduct] = useState<Product | null>(null);

  const categories = useMemo(() => {
    const unique = Array.from(new Set(products.map((p) => p.category).filter(Boolean)));
    return [{ label: "All Categories", value: "all" }, ...unique.map((c) => ({ label: c, value: c }))];
  }, [products]);

  const filteredProducts = useMemo(() => {
    return products
      .filter((p) => {
        const q = search.trim().toLowerCase();
        const matchesQuery =
          !q ||
          p.productName.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q);
        const matchesCat = categoryFilter === "all" || p.category === categoryFilter;
        return matchesQuery && matchesCat;
      })
      .sort((a, b) => {
        if (sortBy === "oldest") return a.createdAt.localeCompare(b.createdAt);
        if (sortBy === "price-asc") return (a.price ?? 0) - (b.price ?? 0);
        if (sortBy === "price-desc") return (b.price ?? 0) - (a.price ?? 0);
        if (sortBy === "name") return a.productName.localeCompare(b.productName);
        return b.createdAt.localeCompare(a.createdAt);
      });
  }, [products, search, categoryFilter, sortBy]);

  const handleOpenCreate = () => {
    setEditingProduct(null);
    setModalOpen(true);
  };

  const handleSubmitProduct = async (
    data: {
      productName: string;
      category: string;
      description: string;
      price: number | null;
      currency: string;
      targetAudience: string;
      keyFeatures: string[];
      imageUrl: string;
      productUrl: string;
      additionalInformation: string;
    },
    imageFile: File | null
  ) => {
    try {
      let finalImageUrl = data.imageUrl;
      if (imageFile) {
        finalImageUrl = await uploadImage(imageFile, "product-images");
      }
      const payload = { ...data, imageUrl: finalImageUrl, brandId: brand?.id ?? null };
      if (editingProduct) {
        await updateProduct(editingProduct.id, payload);
        toast({ title: "Product updated", variant: "success" });
      } else {
        await createProduct(payload);
        toast({ title: "Product added to library", variant: "success" });
      }
    } catch (err) {
      toast({
        title: "Failed to save product",
        description: err instanceof Error ? err.message : "Please try again.",
        variant: "error",
      });
    }
  };

  const handleConfirmDelete = async () => {
    if (!deletingProduct) return;
    try {
      await deleteProduct(deletingProduct.id);
      toast({
        title: "Product deleted",
        description: `${deletingProduct.productName} has been removed.`,
        variant: "info",
      });
      setDeletingProduct(null);
    } catch (err) {
      toast({
        title: "Failed to delete product",
        description: err instanceof Error ? err.message : "Please try again.",
        variant: "error",
      });
    }
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="My Products"
        description="Manage your reusable product catalog. Launch a tailored campaign directly from any saved item."
        actions={
          <Button onClick={handleOpenCreate} leftIcon={<Plus className="h-4 w-4" />}>
            Add Product
          </Button>
        }
      />

      {/* Filter & Search Bar */}
      <div className="surface-card p-4 grid grid-cols-1 md:grid-cols-12 gap-3 items-center">
        <div className="md:col-span-6 relative">
          <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#77738B]" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search products by name, category, or description..."
            className="h-10 w-full rounded-control border border-[#E9E6F1] dark:border-[#2A2545] bg-[#F8F7FC] dark:bg-[#11101C] pl-9 pr-3 text-sm text-[#242137] dark:text-white placeholder:text-[#77738B] focus:outline-none focus:border-[#635BFF]"
          />
        </div>
        <div className="md:col-span-3">
          <Select
            aria-label="Filter by category"
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            options={categories}
          />
        </div>
        <div className="md:col-span-3">
          <Select
            aria-label="Sort products"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            options={[
              { label: "Newest first", value: "newest" },
              { label: "Oldest first", value: "oldest" },
              { label: "Name (A–Z)", value: "name" },
              { label: "Price: Low to High", value: "price-asc" },
              { label: "Price: High to Low", value: "price-desc" },
            ]}
          />
        </div>
      </div>

      {/* Product Grid or Empty State */}
      {filteredProducts.length === 0 ? (
        <EmptyState
          icon={<Package className="h-7 w-7" />}
          title={products.length === 0 ? "Your product library is empty" : "No matching products"}
          description={
            products.length === 0
              ? "Add your first product with a clear photo, price, and verified features to start generating campaigns."
              : "Try adjusting your search query or category filter."
          }
          action={
            products.length === 0 ? (
              <Button onClick={handleOpenCreate} leftIcon={<Plus className="h-4 w-4" />}>
                Add Your First Product
              </Button>
            ) : (
              <Button
                variant="outline"
                onClick={() => {
                  setSearch("");
                  setCategoryFilter("all");
                }}
              >
                Clear Filters
              </Button>
            )
          }
        />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onGenerateCampaign={(p) => navigate(`/app/generator?productId=${p.id}`)}
              onEdit={(p) => {
                setEditingProduct(p);
                setModalOpen(true);
              }}
              onDelete={(p) => setDeletingProduct(p)}
            />
          ))}
        </div>
      )}

      <ProductFormModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        initialProduct={editingProduct}
        onSubmitProduct={handleSubmitProduct}
      />

      <ConfirmationDialog
        open={Boolean(deletingProduct)}
        onClose={() => setDeletingProduct(null)}
        onConfirm={handleConfirmDelete}
        title="Delete Product"
        description={`Are you sure you want to delete "${deletingProduct?.productName}"? Saved campaigns will retain their product snapshot.`}
        confirmLabel="Delete Product"
        destructive
      />
    </div>
  );
}
