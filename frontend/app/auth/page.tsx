"use client";

import Image from "next/image";
import Form from "next/form";
import { authHandler } from "@/lib/auth-handler";
import { useAuthRefresh } from "@/hooks/use-auth";

export default function Home() {
	useAuthRefresh();

  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex min-h-screen w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start p-2">
        <p className="max-w-md text-lg leading-8 text-zinc-600 dark:text-zinc-400">
          Built with{" "}
          <Image
            className="dark:invert"
            src="/next.svg"
            alt="Next.js logo"
            width={100}
            height={20}
            priority
          />
        </p>
        <div className="flex flex-col h-[80%] justify-center items-center gap-6 text-center sm:items-start sm:text-left absolute">
          <h1 className="max-w-xs text-3xl font-semibold leading-10 tracking-tight text-black dark:text-zinc-50">
            Login / Register
          </h1>
          <p className="max-w-md text-lg leading-8 text-zinc-600 dark:text-zinc-400">
            To test my Nest.js / Next.js fullstack chat application please login
            or register through this{" "}
            <span className="font-medium text-zinc-950 dark:text-zinc-50">
              Portal{" "}
            </span>
            .
          </p>
          <Form className="w-full flex flex-col gap-6" action="/login">
            <input
              type="email"
              name="email"
              placeholder="Email"
              required
              className="w-full border-1 border-solid border-lime-50 rounded-lg p-2"
            />
            <input
              type="password"
              name="password"
              placeholder="Password"
              required
              className="w-full border-1 border-solid border-lime-50 rounded-lg p-2"
            />
            <div className="flex flex-row gap-3">
              <button
                formAction={authHandler().handleLogin}
                className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-foreground px-5 text-background transition-colors hover:bg-[#383838] dark:hover:bg-[#ccc] md:w-[158px]"
              >
                <Image
                  className="dark:invert"
                  src="/vercel.svg"
                  alt="Vercel logomark"
                  width={16}
                  height={16}
                />
                Login
              </button>
              <button
                formAction={authHandler().handleRegister}
                className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-foreground px-5 text-background transition-colors hover:bg-[#383838] dark:hover:bg-[#ccc] md:w-[158px]"
              >
                Register
              </button>
            </div>
          </Form>
        </div>
      </main>
    </div>
  );
}
