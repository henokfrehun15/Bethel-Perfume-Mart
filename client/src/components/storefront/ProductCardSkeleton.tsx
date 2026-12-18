import Skeleton from "@/components/Skeleton";

/**
 * Placeholder for ProductCard.
 *
 * It reuses the real card markup and classes, so the loading grid keeps
 * the squared image panel, hairline border and type rhythm of the bold
 * design instead of jumping when the products arrive.
 */
export default function ProductCardSkeleton() {
  return (
    <article className="product-card" aria-hidden="true">
      <div className="product-image">
        <Skeleton className="skeleton-fill" />
        <Skeleton className="skeleton-badge" />
      </div>

      <div className="product-info">
        <div className="skeleton-copy">
          <Skeleton className="skeleton-label" />
          <Skeleton className="skeleton-title" />
        </div>

        <Skeleton className="skeleton-price" />
      </div>
    </article>
  );
}
