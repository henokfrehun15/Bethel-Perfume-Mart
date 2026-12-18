import Skeleton from "@/components/Skeleton";
import ProductCardSkeleton from "@/components/storefront/ProductCardSkeleton";
import StorefrontHeader from "@/components/storefront/StorefrontHeader";

const CARD_COUNT = 8;
const CHIP_COUNT = 4;

/**
 * Skeleton shown while the server renders a filtered catalogue view.
 *
 * It mirrors the real page — title, toolbar, results row and card grid —
 * so the bold layout holds its shape while the data loads.
 *
 * NOTE: the sibling [slug] route deliberately has no loading.tsx —
 * there, a loading boundary swallows the 404 status of notFound()
 * (vercel/next.js#93253). This route never calls notFound(), so the
 * boundary is safe.
 */
export default function ProductsLoading() {
  return (
    <main>
      <StorefrontHeader />

      <section className="page" aria-busy="true">
        <p className="sr-only" role="status">
          Loading fragrances…
        </p>

        <div className="shop-title">
          <Skeleton className="skeleton-eyebrow" />
          <Skeleton className="skeleton-heading" />
          <Skeleton className="skeleton-lede" />
        </div>

        <div className="toolbar">
          <Skeleton className="skeleton-search" />

          <div className="filters">
            {Array.from({ length: CHIP_COUNT }).map((_, index) => (
              <Skeleton key={index} className="skeleton-chip" />
            ))}
          </div>
        </div>

        <div className="result-meta">
          <Skeleton className="skeleton-meta" />
          <Skeleton className="skeleton-meta" />
        </div>

        <div className="product-grid">
          {Array.from({ length: CARD_COUNT }).map((_, index) => (
            <ProductCardSkeleton key={index} />
          ))}
        </div>
      </section>
    </main>
  );
}
