"use client";

import Image from "next/image";
import Link from "next/link";
import DOMPurify from "isomorphic-dompurify";
import { Button } from "@/components/ui/button";
import { products } from "@wix/stores";

const ProductCard = ({ product }: { product: products.Product }) => {
  const description = product.additionalInfoSections?.find(
    (section: any) => section.title === "shortDesc"
  )?.description;

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    console.log("Add to cart:", product.name);
    // Add your cart logic here
  };

  return (
    <div className="group flex flex-col bg-light-card rounded-2xl overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
      <Link href={"/" + product.slug} className="flex-1">
        <div className="relative w-full h-72">
          <Image
            src={product.media?.mainMedia?.image?.url || "/product.png"}
            alt={product.name || "Product image"}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            className="absolute object-cover z-10 hover:opacity-0 transition-opacity duration-500"
          />
          {product.media?.items && (
            <Image
              src={product.media?.items[1]?.image?.url || "/product.png"}
              alt={product.name || "Product image"}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
              className="absolute object-cover z-0"
            />
          )}
        </div>
      </Link>

      <div className="p-4 space-y-3 flex-1 flex flex-col">
        <div className="flex justify-between items-start">
          <span className="font-medium text-s line-clamp-2 flex-1 mr-2">
            {product.name}
          </span>
          <span className="font-semibold text-sm whitespace-nowrap">
            {product.priceData?.formatted?.price ||
              product.price?.formatted?.price ||
              "N/A"}
          </span>
        </div>

        <div className="min-h-[40px] flex-1">
          {description && (
            <div
              className="text-sm text-gray-500 line-clamp-3"
              dangerouslySetInnerHTML={{
                __html: DOMPurify.sanitize(description),
              }}
            />
          )}
        </div>

        <Button
          className="w-full bg-light-background text-black hover:bg-light-secondary transition-colors mt-auto "
          onClick={handleAddToCart}
        >
          Add to Cart
        </Button>
      </div>
    </div>
  );
};

export default ProductCard;
