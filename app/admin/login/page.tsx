import { Lock } from "lucide-react";
import { SubmitButton } from "@/components/SubmitButton";
import { loginAdmin } from "@/app/admin/actions";

export default function AdminLoginPage() {
  return (
    <main className="container-page flex min-h-[calc(100vh-9rem)] items-center justify-center py-12">
      <form action={loginAdmin} className="w-full max-w-md rounded-md border border-line bg-white p-8 shadow-soft">
        <div className="flex size-12 items-center justify-center rounded-md bg-ink text-white">
          <Lock size={22} aria-hidden="true" />
        </div>
        <h1 className="mt-5 text-3xl font-black text-ink">Admin login</h1>
        <p className="mt-2 leading-7 text-slate-600">
          Enter the configured admin password to manage leads and business settings.
        </p>
        <label className="mt-6 grid gap-2">
          <span className="label">Password</span>
          <input className="input" name="password" type="password" required autoComplete="current-password" />
        </label>
        <div className="mt-6">
          <SubmitButton label="Log in" />
        </div>
      </form>
    </main>
  );
}
