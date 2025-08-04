"use client";

import { Suspense } from "react";
import { ToastContainer } from "react-toastify";

export default function AuthLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <section className="bg-gradient-to-bl from-primary-40 to-primary-30 bg-opacity-25 w-screen h-screen">
      <Suspense fallback={<div>Loading...</div>}>
        <div>
          <main className="w-screen h-screen">{children}</main>
        </div>

        <ToastContainer limit={5} pauseOnFocusLoss={false} autoClose={4000} />
      </Suspense>
    </section>
  );
}
