"use client";

import NavigationPage from "@/components/layouts/navigation";
import { Suspense } from "react";
import { ToastContainer } from "react-toastify";

export default function DashboardLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <section>
      <Suspense fallback={<div>Loading...</div>}>
        <div className="w-full flex flex-row justify-end border-b border-neutral-300">
          <NavigationPage />
        </div>

        <div>
          <main>{children}</main>
        </div>
        <ToastContainer limit={5} pauseOnFocusLoss={false} autoClose={4000} />
      </Suspense>
    </section>
  );
}
