"use client";

import { useFormStatus } from "react-dom";
import { ArrowRight } from "lucide-react";

export function SubmitButton({ label = "Submit" }: { label?: string }) {
  const { pending } = useFormStatus();

  return (
    <button className="btn-primary w-full sm:w-auto" type="submit" disabled={pending}>
      {pending ? "Saving..." : label}
      <ArrowRight size={17} aria-hidden="true" />
    </button>
  );
}
