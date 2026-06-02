import Link from "next/link";
import { LogOut } from "lucide-react";
import { logoutAdmin } from "@/app/admin/actions";

export function AdminNav() {
  return (
    <div className="border-b border-line bg-white">
      <div className="container-page flex flex-col gap-3 py-4 sm:flex-row sm:items-center sm:justify-between">
        <nav className="flex flex-wrap gap-2 text-sm font-bold">
          <Link className="rounded-md px-3 py-2 hover:bg-field" href="/admin">
            Dashboard
          </Link>
          <Link className="rounded-md px-3 py-2 hover:bg-field" href="/admin/leads">
            Leads
          </Link>
          <Link className="rounded-md px-3 py-2 hover:bg-field" href="/admin/settings">
            Settings
          </Link>
        </nav>
        <form action={logoutAdmin}>
          <button className="btn-secondary py-2" type="submit">
            <LogOut size={16} aria-hidden="true" />
            Log out
          </button>
        </form>
      </div>
    </div>
  );
}
