import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useInternetIdentity } from "@caffeineai/core-infrastructure";
import { useQueryClient } from "@tanstack/react-query";
import { Link, useLocation } from "@tanstack/react-router";
import {
  BookOpen,
  ExternalLink,
  FlaskConical,
  LogIn,
  LogOut,
  Settings,
} from "lucide-react";
import React from "react";
import { useAuth } from "../hooks/useAuth";

const navItems = [
  { to: "/chart", label: "Film Chart", icon: FlaskConical },
  { to: "/guides", label: "Guides", icon: BookOpen },
  { to: "/resources", label: "Resources", icon: ExternalLink },
];

export function Navigation() {
  const location = useLocation();
  const { login, clear, identity } = useInternetIdentity();
  const queryClient = useQueryClient();
  const { isAdmin } = useAuth();

  const handleAuth = async () => {
    if (identity) {
      await clear();
      queryClient.clear();
    } else {
      try {
        await login();
      } catch (err: unknown) {
        const error = err as Error;
        if (error.message === "User is already authenticated") {
          await clear();
          setTimeout(() => login(), 300);
        }
      }
    }
  };

  const allNavItems = [
    ...navItems,
    ...(isAdmin ? [{ to: "/admin", label: "Admin", icon: Settings }] : []),
  ];

  return (
    <>
      {/* Desktop sidebar */}
      <aside className="hidden md:flex flex-col w-56 bg-card border-r border-border min-h-screen sticky top-0">
        <div className="px-5 py-6 border-b border-border">
          <h1 className="font-display text-lg font-bold tracking-tight text-foreground">
            Darkroom
            <br />
            <span className="text-accent">Reference</span>
          </h1>
        </div>
        <nav className="flex-1 px-3 py-4 space-y-1" data-ocid="sidebar-nav">
          {allNavItems.map(({ to, label, icon: Icon }) => {
            const active =
              location.pathname === to ||
              location.pathname.startsWith(`${to}/`);
            return (
              <Link
                key={to}
                to={to}
                className={cn(
                  "flex items-center gap-3 px-3 py-2.5 rounded text-sm font-medium transition-smooth",
                  active
                    ? "bg-accent/20 text-accent border-l-2 border-accent pl-[calc(0.75rem_-_2px)]"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted/40",
                )}
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span>{label}</span>
              </Link>
            );
          })}
        </nav>
        <div className="px-3 py-4 border-t border-border">
          <Button
            variant="outline"
            size="sm"
            onClick={handleAuth}
            className="w-full gap-2 text-xs"
            data-ocid="auth-btn-desktop"
          >
            {identity ? (
              <>
                <LogOut className="w-3.5 h-3.5" />
                Sign Out
              </>
            ) : (
              <>
                <LogIn className="w-3.5 h-3.5" />
                Instructor Login
              </>
            )}
          </Button>
        </div>
      </aside>

      {/* Mobile bottom tab bar */}
      <nav
        className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-card border-t border-border flex"
        data-ocid="mobile-nav"
      >
        {allNavItems.map(({ to, label, icon: Icon }) => {
          const active =
            location.pathname === to || location.pathname.startsWith(`${to}/`);
          return (
            <Link
              key={to}
              to={to}
              className={cn(
                "flex-1 flex flex-col items-center justify-center py-2 gap-0.5 text-[10px] font-medium transition-colors min-h-[52px]",
                active ? "text-accent" : "text-muted-foreground",
              )}
            >
              <Icon className="w-5 h-5" />
              <span>{label}</span>
            </Link>
          );
        })}
        <button
          type="button"
          onClick={handleAuth}
          className="flex-1 flex flex-col items-center justify-center py-2 gap-0.5 text-[10px] font-medium text-muted-foreground hover:text-foreground transition-colors min-h-[52px]"
          data-ocid="auth-btn-mobile"
        >
          {identity ? (
            <>
              <LogOut className="w-5 h-5" />
              <span>Sign Out</span>
            </>
          ) : (
            <>
              <LogIn className="w-5 h-5" />
              <span>Login</span>
            </>
          )}
        </button>
      </nav>
    </>
  );
}
