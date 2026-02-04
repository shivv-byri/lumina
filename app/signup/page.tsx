import Link from "next/link";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export default function SignupPage() {
  return (
    <main className="min-h-screen bg-white text-zinc-950 dark:bg-zinc-950 dark:text-white px-6">
      <div className="mx-auto flex min-h-screen w-full max-w-md flex-col justify-center gap-6 py-16">
        <Card className="border-zinc-200/70 bg-white/80 shadow-sm dark:border-zinc-800 dark:bg-zinc-900/60">
          <CardHeader className="space-y-2">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-zinc-500 dark:text-zinc-400">
              Join Lumina
            </p>
            <CardTitle className="text-2xl">Create your account</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <label className="text-xs font-semibold uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400">
                Email
              </label>
              <Input type="email" placeholder="you@studio.com" />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-semibold uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400">
                Password
              </label>
              <Input type="password" placeholder="Create a password" />
            </div>
            <Button className="w-full" size="lg">
              Sign up
            </Button>
          </CardContent>
        </Card>
        <p className="text-center text-sm text-zinc-500 dark:text-zinc-400">
          Already have an account?{" "}
          <Link href="/login" className="font-medium text-zinc-900 hover:underline dark:text-white">
            Log in
          </Link>
        </p>
      </div>
    </main>
  );
}
