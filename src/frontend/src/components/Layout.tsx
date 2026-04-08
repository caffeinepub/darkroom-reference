import { Toaster } from "@/components/ui/sonner";
import type React from "react";
import { Navigation } from "./Navigation";

interface LayoutProps {
  children: React.ReactNode;
}

export function Layout({ children }: LayoutProps) {
  return (
    <div className="dark min-h-screen bg-background text-foreground flex">
      <Navigation />
      <main className="flex-1 flex flex-col min-h-screen pb-[52px] md:pb-0">
        <div className="flex-1 max-w-4xl w-full mx-auto px-4 py-6 md:py-8">
          {children}
        </div>
        <footer className="bg-card border-t border-border px-4 py-3 text-center mt-auto">
          <p className="type-caption">
            © {new Date().getFullYear()}. Built with love using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(
                typeof window !== "undefined" ? window.location.hostname : "",
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent hover:underline"
            >
              caffeine.ai
            </a>
          </p>
        </footer>
      </main>
      <Toaster theme="dark" richColors />
    </div>
  );
}
