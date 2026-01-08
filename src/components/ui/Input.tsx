"use client";

import { cn } from "@/lib/utils";

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export function Input({ label, error, className, id, ...props }: InputProps) {
  return (
    <div className="w-full">
      {label && (
        <label
          htmlFor={id}
          className="block text-sm text-[var(--muted-foreground)] mb-2 font-[family-name:var(--font-inter)]"
        >
          {label}
        </label>
      )}
      <input
        id={id}
        className={cn(
          "w-full px-4 py-3 bg-transparent border border-[var(--border)] text-[var(--foreground)]",
          "placeholder:text-[var(--muted-foreground)] placeholder:font-light",
          "focus:outline-none focus:border-[var(--accent-dark)] transition-colors duration-200",
          "font-[family-name:var(--font-inter)] font-light",
          error && "border-red-400",
          className
        )}
        {...props}
      />
      {error && (
        <p className="mt-1 text-sm text-red-500">{error}</p>
      )}
    </div>
  );
}

interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
}

export function Textarea({ label, error, className, id, ...props }: TextareaProps) {
  return (
    <div className="w-full">
      {label && (
        <label
          htmlFor={id}
          className="block text-sm text-[var(--muted-foreground)] mb-2 font-[family-name:var(--font-inter)]"
        >
          {label}
        </label>
      )}
      <textarea
        id={id}
        className={cn(
          "w-full px-4 py-3 bg-transparent border border-[var(--border)] text-[var(--foreground)]",
          "placeholder:text-[var(--muted-foreground)] placeholder:font-light",
          "focus:outline-none focus:border-[var(--accent-dark)] transition-colors duration-200",
          "font-[family-name:var(--font-inter)] font-light resize-none",
          error && "border-red-400",
          className
        )}
        {...props}
      />
      {error && (
        <p className="mt-1 text-sm text-red-500">{error}</p>
      )}
    </div>
  );
}
