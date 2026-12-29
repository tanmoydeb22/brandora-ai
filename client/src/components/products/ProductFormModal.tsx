import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Modal } from "@/components/ui/Modal";
import { Input, Select, Textarea } from "@/components/ui/FormControls";
import { Button } from "@/components/ui/Button";
import { ImageUploader } from "@/components/products/ImageUploader";
import { productSchema, type ProductFormValues } from "@/validations/schemas";
import type { Product } from "@/types";

const PRODUCT_CATEGORIES = [
  "Fashion",
  "Skincare",
  "Cosmetics",
  "Food",
  "Electronics",
  "Handmade Products",
  "Lifestyle",
  "Home & Decor",
  "Accessories",
  "Other",
];

const CURRENCIES = ["BDT", "USD", "EUR", "GBP", "INR"];

interface ProductFormModalProps {
  open: boolean;
  onClose: () => void;
  initialProduct?: Product | null;
  onSubmitProduct: (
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
  ) => Promise<void> | void;
}

export function ProductFormModal({
  open,
  onClose,
  initialProduct,
  onSubmitProduct,
}: ProductFormModalProps) {
  const {
    register,
    handleSubmit,
    reset,
    watch,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<ProductFormValues>({
    resolver: zodResolver(productSchema),
    defaultValues: {
      productName: "",
      category: "Fashion",
      description: "",
      price: null,
      currency: "BDT",
      targetAudience: "",
      keyFeaturesText: "",
      imageUrl: "",
      productUrl: "",
      additionalInformation: "",
    },
  });

  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  useEffect(() => {
    if (open) {
      setSelectedFile(null);
      reset({
        productName: initialProduct?.productName ?? "",
        category: initialProduct?.category ?? "Fashion",
        description: initialProduct?.description ?? "",
        price: initialProduct?.price ?? null,
        currency: initialProduct?.currency ?? "BDT",
        targetAudience: initialProduct?.targetAudience ?? "",
        keyFeaturesText: initialProduct?.keyFeatures?.join("\n") ?? "",
        imageUrl: initialProduct?.imageUrl ?? "",
        productUrl: initialProduct?.productUrl ?? "",
        additionalInformation: initialProduct?.additionalInformation ?? "",
      });
    }
  }, [open, initialProduct, reset]);

  const imageUrl = watch("imageUrl");

  const onValid = async (values: ProductFormValues) => {
    const keyFeatures = values.keyFeaturesText
      .split(/\n|,/)
      .map((s) => s.trim())
      .filter(Boolean);

    await onSubmitProduct(
      {
        productName: values.productName,
        category: values.category,
        description: values.description,
        price: values.price,
        currency: values.currency,
        targetAudience: values.targetAudience,
        keyFeatures,
        imageUrl: values.imageUrl || "",
        productUrl: values.productUrl || "",
        additionalInformation: values.additionalInformation || "",
      },
      selectedFile
    );
    onClose();
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={initialProduct ? "Edit Product" : "Add New Product"}
      description="Provide verified product details so AI campaigns stay accurate and on-brand."
      size="lg"
    >
      <form onSubmit={handleSubmit(onValid)} className="space-y-5" noValidate>
        <ImageUploader
          label="Product Image"
          value={imageUrl}
          onChange={(dataUrl, file) => {
            setSelectedFile(file);
            setValue("imageUrl", dataUrl, { shouldDirty: true });
          }}
          helperText="Clear studio or lifestyle photos help multimodal AI identify packaging and visual angles."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Input
            label="Product Name *"
            placeholder="e.g., Pastel Jamdani Midi Dress"
            error={errors.productName?.message}
            {...register("productName")}
          />
          <Select
            label="Category *"
            options={PRODUCT_CATEGORIES.map((c) => ({ label: c, value: c }))}
            error={errors.category?.message}
            {...register("category")}
          />
        </div>

        <Textarea
          label="Description *"
          rows={3}
          placeholder="Describe materials, sizing, usage, and what makes this product special..."
          error={errors.description?.message}
          {...register("description")}
        />

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <Input
            label="Price"
            type="number"
            step="0.01"
            placeholder="e.g., 3450"
            error={errors.price?.message}
            {...register("price")}
          />
          <Select
            label="Currency"
            options={CURRENCIES.map((c) => ({ label: c, value: c }))}
            {...register("currency")}
          />
          <Input
            label="Target Audience"
            placeholder="e.g., Young urban women"
            error={errors.targetAudience?.message}
            {...register("targetAudience")}
          />
        </div>

        <Textarea
          label="Key Features (one per line)"
          rows={3}
          placeholder={"Breathable handloom cotton blend\nSoft inner lining\nSizes S, M, L, XL"}
          helperText="Only list verified features — Brandora AI will never invent unsupported claims."
          error={errors.keyFeaturesText?.message}
          {...register("keyFeaturesText")}
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Input
            label="Product URL"
            placeholder="https://yourstore.com/product"
            error={errors.productUrl?.message}
            {...register("productUrl")}
          />
          <Input
            label="Additional Information"
            placeholder="e.g., 48-hour Dhaka delivery, gift box included"
            error={errors.additionalInformation?.message}
            {...register("additionalInformation")}
          />
        </div>

        <div className="flex items-center justify-end gap-2.5 pt-3 border-t border-[#E9E6F1] dark:border-[#2A2545]">
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" isLoading={isSubmitting}>
            {initialProduct ? "Save Changes" : "Add Product"}
          </Button>
        </div>
      </form>
    </Modal>
  );
}
