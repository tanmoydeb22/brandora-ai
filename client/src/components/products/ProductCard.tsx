import { Sparkles, Pencil, Trash2, Package } from "lucide-react";
import type { Product } from "@/types";
import { formatCurrency } from "@/utils/formatters";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";

interface ProductCardProps {
  product: Product;
  onGenerateCampaign: (product: Product) => void;
  onEdit: (product: Product) => void;
  onDelete: (product: Product) => void;
}

export function ProductCard({
  product,
  onGenerateCampaign,
  onEdit,
  onDelete,
}: ProductCardProps) {
  return (
    <div className="surface-card overflow-hidden flex flex-col hover:shadow-card-hover transition-shadow">
      <div className="relative h-48 bg-[#171329] overflow-hidden">
        {product.imageUrl ? (
          <img
            src={product.imageUrl}
            alt={product.productName}
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-[#77738B]">
            <Package className="h-10 w-10" />
          </div>
        )}
        <div className="absolute top-3 left-3">
          <Badge variant="dark">{product.category || "General"}</Badge>
        </div>
        <div className="absolute bottom-3 right-3 rounded-full bg-[#11101C]/85 px-2.5 py-1 text-xs font-semibold text-white backdrop-blur-sm">
          {formatCurrency(product.price, product.currency)}
        </div>
      </div>

      <div className="p-5 flex-1 flex flex-col justify-between gap-4">
        <div className="space-y-1.5">
          <h3 className="text-base font-semibold text-[#242137] dark:text-white line-clamp-1">
            {product.productName}
          </h3>
          <p className="text-xs text-[#77738B] dark:text-[#A5A0BD] line-clamp-2 leading-relaxed">
            {product.description}
          </p>
        </div>

        <div className="flex items-center gap-2 pt-2 border-t border-[#E9E6F1] dark:border-[#2A2545]">
          <Button
            size="sm"
            className="flex-1"
            onClick={() => onGenerateCampaign(product)}
            leftIcon={<Sparkles className="h-3.5 w-3.5" />}
          >
            Generate Campaign
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => onEdit(product)}
            aria-label={`Edit ${product.productName}`}
          >
            <Pencil className="h-3.5 w-3.5" />
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => onDelete(product)}
            aria-label={`Delete ${product.productName}`}
            className="hover:border-[#EF4444]/50 hover:text-[#EF4444]"
          >
            <Trash2 className="h-3.5 w-3.5" />
          </Button>
        </div>
      </div>
    </div>
  );
}
