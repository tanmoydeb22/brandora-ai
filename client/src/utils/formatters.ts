export function formatCurrency(price: number | null | undefined, currency = "BDT"): string {
  if (price === null || price === undefined || Number.isNaN(price)) {
    return "Price not set";
  }
  if (currency === "BDT") {
    return `৳${price.toLocaleString("en-US")}`;
  }
  try {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency,
      maximumFractionDigits: 2,
    }).format(price);
  } catch {
    return `${currency} ${price.toLocaleString("en-US")}`;
  }
}

export function formatDate(isoString: string): string {
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) return isoString;
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(date);
}

export function getInitials(name: string | null | undefined): string {
  if (!name?.trim()) return "BA";
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}
