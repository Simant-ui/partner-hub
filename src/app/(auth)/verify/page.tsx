"use client";

import { useState, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import toast from "react-hot-toast";
import Link from "next/link";
import { Heart, Loader2 } from "lucide-react";

function VerifyForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const emailParam = searchParams.get("email") || "";
  
  const [email, setEmail] = useState(emailParam);
  const [code, setCode] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const res = await fetch("/api/verify", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, code }),
      });

      const data = await res.json();

      if (res.ok) {
        toast.success(data.message);
        router.push("/login");
      } else {
        toast.error(data.message || "Verification failed");
      }
    } catch (err: any) {
      toast.error(err.message || "An unexpected error occurred");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <div className="text-center">
        <h2 className="mt-2 text-2xl font-bold tracking-tight text-gray-900">Verify your email</h2>
        <p className="mt-2 text-sm text-gray-500">We sent a 6-digit code to your email address.</p>
      </div>

      <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
        <div className="space-y-4 rounded-md shadow-sm">
          <div>
            <label className="block text-sm font-medium leading-6 text-gray-900 mb-2">Email address</label>
            <input
              id="email"
              name="email"
              type="email"
              required
              className="block w-full rounded-md border-0 py-2.5 px-3.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-inset focus:ring-pink-600 sm:text-sm sm:leading-6"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              readOnly={!!emailParam}
            />
          </div>
          <div>
            <label className="block text-sm font-medium leading-6 text-gray-900 mb-2">6-Digit Code</label>
            <input
              id="code"
              name="code"
              type="text"
              required
              maxLength={6}
              className="block w-full rounded-md border-0 py-2.5 px-3.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-pink-600 sm:text-sm sm:leading-6 text-center text-lg tracking-widest"
              value={code}
              onChange={(e) => setCode(e.target.value)}
              placeholder="123456"
            />
          </div>
        </div>

        <div>
          <button
            type="submit"
            disabled={isLoading || code.length !== 6}
            className="flex w-full justify-center rounded-md bg-pink-600 px-3 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-pink-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pink-600 disabled:opacity-50 disabled:cursor-not-allowed items-center"
          >
             {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            Verify Account
          </button>
        </div>
      </form>

      <p className="mt-10 text-center text-sm text-gray-500">
        Didn&apos;t receive it?{" "}
        <Link href="/login" className="font-semibold leading-6 text-pink-600 hover:text-pink-500">
           Try registering again or Log in
        </Link>
      </p>
    </  >
  );
}

export default function VerifyPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center p-4 sm:p-8 bg-gray-50/50">
      <Link href="/" className="mb-8 flex items-center justify-center font-bold text-2xl">
        <Heart className="mr-2 h-8 w-8 text-pink-500" />
        Partner Hub
      </Link>
      
      <div className="w-full max-w-md space-y-8 rounded-2xl bg-white p-8 shadow-xl ring-1 ring-gray-900/5 sm:p-10">
        <Suspense fallback={<div className="flex justify-center"><Loader2 className="h-8 w-8 animate-spin text-pink-500" /></div>}>
          <VerifyForm />
        </Suspense>
      </div>
    </div>
  );
}
