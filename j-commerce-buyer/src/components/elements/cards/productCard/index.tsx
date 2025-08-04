import { ProductInterface } from "@/stores/instances/productIntstance/interface";
import React from "react";

export default function ProductCard({
  i,
  item,
}: {
  i: number;
  item: ProductInterface;
}) {
  return (
    <div className="w-full flex flex-col rounded-md bg-neutral-20 justify-center items-center gap-y-3 p-3">
      <div className="w-full flex items-center justify-center text-center h-56 bg-neutral-50 border border-neutral-30 shadow-sm rounded-sm">
        <p>{`Product ${i + 1}`}</p>
      </div>

      <div className="w-full flex flex-col gap-y-3">
        <h3 className="text-semibold text-[18px] text-center">{item?.name}</h3>

        <p className="text-[14px] text-center">{item?.description}</p>
      </div>

      <div className="w-full flex flex-row justify-between items-center px-2">
        <p className="text-semibold text-[14px]">Rp. {item?.price}</p>

        <p className="text-[14px]">Jumlah Stock: {item?.stock}</p>
      </div>
    </div>
  );
}
