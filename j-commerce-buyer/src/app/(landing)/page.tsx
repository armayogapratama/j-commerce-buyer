"use client";

import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import ProductCard from "@/components/elements/cards/productCard";
import { useQuery } from "@tanstack/react-query";
import { productLists } from "@/stores/instances/productIntstance/api";
import { ProductInterface } from "@/stores/instances/productIntstance/interface";

export default function LandingPage() {
  const router = useRouter();

  const { data, refetch } = useQuery({
    queryKey: ["products"],
    queryFn: productLists,
  });
  const products = data?.data;

  return (
    <main className="font-sans grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:py-36 sm:px-24">
      <h1 className="text-3xl font-bold text-neutral-80">
        Selamat Datang Di Landing Page JCommerce
      </h1>

      <div className="w-full grid grid-cols-4 justify-center items-center gap-3">
        {products.map((item: ProductInterface, i: number) => {
          return <ProductCard key={i} i={i} item={item} />;
        })}
      </div>
    </main>
  );
}
