"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams, useRouter, usePathname } from "next/navigation";

import Container from "@/components/shared/Container";
import ProductActions from "./ProductActions";
import productService, {
  type Product,
} from "@/services/product.service";
import type { CartProduct } from "@/context/CartContext";
import useAuth from "@/hooks/useAuth";

export default function ProductDetailsPage() {
  const params = useParams();
  const router = useRouter();
  const pathname = usePathname();

  const id = params.id as string;

  const { user, loading: authLoading } = useAuth();

  const [product, setProduct] = useState<Product | null>(null);
  const [relatedProducts, setRelatedProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Authentication Protection + Fetch Product
  useEffect(() => {
    if (authLoading) return;

    if (!user) {
      router.replace(
        `/login?callbackUrl=${encodeURIComponent(pathname)}`,
      );
      return;
    }

    const fetchProduct = async () => {
      try {
        setLoading(true);
        setError("");

        const result = await productService.getProductById(id);
        setProduct(result);

        const related = await productService.getProducts({
          category: result.category,
          limit: 5,
        });

        setRelatedProducts(
          related.products
            .filter((item) => item._id !== result._id)
            .slice(0, 4),
        );
      } catch {
        setError("Product not found or failed to load.");
      } finally {
        setLoading(false);
      }
    };

    if (id) fetchProduct();
  }, [id, user, authLoading, router, pathname]);

  // Wait for Authentication Check
  if (authLoading || (!user && !authLoading)) {
    return (
      <main className="min-h-screen bg-background py-20">
        <Container>
          <p className="text-center text-muted-foreground">
            {authLoading
              ? "Checking authentication..."
              : "Redirecting to login..."}
          </p>
        </Container>
      </main>
    );
  }

  // Product Loading
  if (loading) {
    return (
      <main className="min-h-screen bg-background py-20">
        <Container>
          <p className="text-center text-muted-foreground">
            Loading product details...
          </p>
        </Container>
      </main>
    );
  }

  // Product Error
  if (error || !product) {
    return (
      <main className="min-h-screen bg-background py-20">
        <Container>
          <div className="text-center">
            <h1 className="text-3xl font-bold text-foreground">
              Product Not Found
            </h1>
            <p className="mt-3 text-muted-foreground">
              {error || "This product is not available."}
            </p>
            <Link
              href="/explore"
              className="mt-6 inline-block rounded-xl bg-brand-purple px-6 py-3 font-semibold text-white"
            >
              Explore Products
            </Link>
          </div>
        </Container>
      </main>
    );
  }

  const cartProduct: CartProduct = {
    id: product._id,
    name: product.name,
    category: product.category,
    price: product.discountPrice ?? product.price,
    rating: product.averageRating ?? 0,
    reviews: 0,
    image: product.thumbnail,
    description: product.description,
    features: product.tags ?? [],
    seller: "PixelMart Seller",
  };

  return (
    <main className="min-h-screen bg-background py-10 md:py-14">
      <Container>
        {/* Breadcrumb */}
        <div className="mb-8 flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
          <Link href="/" className="transition hover:text-brand-purple">
            Home
          </Link>
          <span>/</span>
          <Link href="/explore" className="transition hover:text-brand-purple">
            Explore Products
          </Link>
          <span>/</span>
          <span className="font-medium text-foreground">{product.name}</span>
        </div>

        {/* Product Details */}
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-14">
          {/* Product Image */}
          <div>
            <div className="group relative overflow-hidden rounded-3xl border border-border bg-card shadow-lg">
              <div className="absolute left-5 top-5 z-10 rounded-full border border-white/20 bg-black/60 px-4 py-2 text-xs font-semibold text-white backdrop-blur-md">
                Premium Digital Product
              </div>

              <img
                src={product.thumbnail}
                alt={product.name}
                className="aspect-[4/3] w-full object-cover transition duration-700 group-hover:scale-105"
              />
            </div>

            <div className="mt-5 grid grid-cols-3 gap-3">
              <div className="rounded-2xl border border-border bg-card p-4 text-center">
                <p className="text-xl font-bold text-brand-purple">100%</p>
                <p className="mt-1 text-xs text-muted-foreground">
                  Digital Product
                </p>
              </div>

              <div className="rounded-2xl border border-border bg-card p-4 text-center">
                <p className="text-xl font-bold text-brand-purple">5★</p>
                <p className="mt-1 text-xs text-muted-foreground">
                  Quality Design
                </p>
              </div>

              <div className="rounded-2xl border border-border bg-card p-4 text-center">
                <p className="text-xl font-bold text-brand-purple">Easy</p>
                <p className="mt-1 text-xs text-muted-foreground">
                  Customization
                </p>
              </div>
            </div>
          </div>

          {/* Product Information */}
          <div className="flex flex-col">
            <span className="w-fit rounded-full border border-brand-purple/20 bg-brand-purple/10 px-4 py-2 text-sm font-semibold text-brand-purple">
              Digital Product
            </span>

            <h1 className="mt-5 text-3xl font-extrabold leading-tight tracking-tight text-foreground md:text-4xl lg:text-5xl">
              {product.name}
            </h1>

            {/* Rating */}
            <div className="mt-5 flex flex-wrap items-center gap-4">
              <div className="flex items-center gap-2 rounded-lg bg-yellow-500/10 px-3 py-2">
                <span className="text-yellow-500">★</span>
                <span className="font-bold text-foreground">
                  {product.averageRating ?? 0}
                </span>
              </div>

              <span className="text-sm text-muted-foreground">
                Product ID: #{product._id}
              </span>
            </div>

            {/* Description */}
            <div className="mt-7">
              <h2 className="text-lg font-bold text-foreground">
                About This Product
              </h2>

              <p className="mt-3 text-sm leading-8 text-muted-foreground md:text-base">
                {product.description}
              </p>
            </div>

            {/* Seller Information */}
            <div className="mt-7 flex items-center gap-4 rounded-2xl border border-border bg-card p-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-brand-purple/10 text-xl font-bold text-brand-purple">
                P
              </div>

              <div>
                <p className="text-xs text-muted-foreground">Created by</p>
                <h3 className="mt-1 font-bold text-foreground">
                  PixelMart Seller
                </h3>
              </div>

              <span className="ml-auto rounded-full bg-green-500/10 px-3 py-1.5 text-xs font-semibold text-green-600">
                Digital Seller
              </span>
            </div>

            {/* Price Card */}
            <div className="mt-7 rounded-3xl border border-brand-purple/20 bg-brand-purple/[0.04] p-6">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <p className="text-sm text-muted-foreground">Total Price</p>

                  <div className="mt-2 flex items-baseline gap-2">
                    <span className="text-4xl font-extrabold text-brand-purple">
                      ${product.discountPrice ?? product.price}
                    </span>
                    <span className="text-sm text-muted-foreground">
                      USD
                    </span>
                  </div>
                </div>

                <span className="rounded-full bg-green-500/10 px-4 py-2 text-xs font-bold text-green-600">
                  Digital Download
                </span>
              </div>

              <ProductActions product={cartProduct} />

              <p className="mt-4 text-center text-xs text-muted-foreground">
                Secure checkout · Digital product
              </p>
            </div>
          </div>
        </div>

        {/* Product Features */}
        <section className="mt-20">
          <div className="mb-8">
            <span className="text-sm font-bold uppercase tracking-widest text-brand-purple">
              What's Included
            </span>

            <h2 className="mt-2 text-2xl font-extrabold text-foreground md:text-3xl">
              Product Features
            </h2>

            <p className="mt-3 text-sm text-muted-foreground">
              Everything you need to create something amazing.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {(product.tags?.length
              ? product.tags
              : ["Premium Quality", "Digital Download", "Easy to Use"]
            ).map((feature, index) => (
              <div
                key={index}
                className="group flex items-center gap-4 rounded-2xl border border-border bg-card p-5 transition hover:-translate-y-1 hover:border-brand-purple/40 hover:shadow-lg"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-purple/10 text-lg font-bold text-brand-purple transition group-hover:bg-brand-purple group-hover:text-white">
                  ✓
                </div>

                <p className="text-sm font-semibold text-foreground">
                  {feature}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <section className="mt-20 border-t border-border pt-14">
            <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
              <div>
                <span className="text-sm font-bold uppercase tracking-widest text-brand-purple">
                  You May Also Like
                </span>

                <h2 className="mt-2 text-2xl font-extrabold text-foreground md:text-3xl">
                  Related Products
                </h2>
              </div>

              <Link
                href="/explore"
                className="text-sm font-semibold text-brand-purple transition hover:underline"
              >
                Explore All →
              </Link>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {relatedProducts.map((item) => (
                <Link
                  key={item._id}
                  href={`/products/${item._id}`}
                  className="group overflow-hidden rounded-2xl border border-border bg-card transition hover:-translate-y-2 hover:shadow-xl"
                >
                  <div className="overflow-hidden">
                    <img
                      src={item.thumbnail}
                      alt={item.name}
                      loading="lazy"
                      className="aspect-[4/3] w-full object-cover transition duration-500 group-hover:scale-110"
                    />
                  </div>

                  <div className="p-4">
                    <span className="text-xs font-semibold text-brand-purple">
                      Digital Product
                    </span>

                    <h3 className="mt-2 line-clamp-1 font-bold text-foreground transition group-hover:text-brand-purple">
                      {item.name}
                    </h3>

                    <div className="mt-4 flex items-center justify-between">
                      <span className="font-extrabold text-brand-purple">
                        ${item.discountPrice ?? item.price}
                      </span>

                      <span className="text-sm text-muted-foreground">
                        ⭐ {item.averageRating ?? 0}
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* Back Button */}
        <div className="mt-14 text-center">
          <Link
            href="/explore"
            className="inline-flex items-center gap-2 rounded-xl border border-border px-6 py-3 text-sm font-semibold text-foreground transition hover:border-brand-purple hover:text-brand-purple"
          >
            ← Back to All Products
          </Link>
        </div>
      </Container>
    </main>
  );
}