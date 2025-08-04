"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function NavigationPage() {
  const pathname = usePathname();
  const isActive = (path: string) => pathname === path;

  return (
    <section
      className={`flex flex-row justify-between items-center bg-primary-30 shadow-md w-full py-8 fixed transition-all duration-1000`}>
      <div className="w-full px-24 flex flex-row justify-between items-center">
        <div className="w-4/12 flex flex-row gap-x-3">
          <Link
            href={"/"}
            className="w-full flex flex-row items-center gap-x-3">
            <p className="w-11/12 text-[16px] font-bold">JCommerce</p>
          </Link>
        </div>

        <div className="w-full flex flex-row justify-end gap-x-6">
          <div className="w-full flex flex-row justify-end items-center gap-x-12">
            <Link
              href="/top-up"
              className={`font-normal text-[16px] px-2 hover:text-red-600 ${
                isActive("/top-up") ? "text-red-600" : "text-black"
              }`}>
              Product
            </Link>

            <Link
              href="/transaction"
              className={`font-normal text-[16px] hover:text-red-600 ${
                isActive("/transaction") ? "text-red-600" : "text-black"
              }`}>
              Order
            </Link>

            <Link
              href="/account"
              className={`font-normal text-[16px] hover:text-red-600 ${
                isActive("/account") ? "text-red-600" : "text-black"
              }`}>
              History
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
