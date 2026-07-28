"use client";

import Link from "next/link";
import { Menu } from "lucide-react";
import { usePathname } from "next/navigation";

import Logo from "@/components/common/Logo";
import Container from "@/components/layout/Container";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { NAVIGATION } from "@/config/navigation";
import useScrolled from "@/hooks/useScrolled";
import { cn } from "@/lib/utils";

export default function Navbar() {
  const pathname = usePathname();
  const scrolled = useScrolled();

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <Container>
        <div
          className={cn(
            "mt-6 flex h-16 items-center justify-between rounded-full px-6 transition-all duration-300",
            scrolled
              ? "border border-white/20 bg-white/90 shadow-xl backdrop-blur-xl"
              : "bg-transparent"
          )}
        >
          <Logo />

          <nav className="hidden items-center gap-8 lg:flex">
            {NAVIGATION.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "text-sm font-medium transition-colors",
                  scrolled
                    ? "text-gray-700 hover:text-amber-600"
                    : "text-white hover:text-amber-300",
                  pathname === item.href &&
                    (scrolled ? "text-amber-600" : "text-amber-300")
                )}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="hidden lg:block">
            <Link href="/contact">
              <Button size="lg">Book Now</Button>
            </Link>
          </div>

          <div className="lg:hidden">
            <Sheet>
              <SheetTrigger
                render={
                  <Button variant="ghost" size="icon-lg">
                    <Menu className="size-5" />
                  </Button>
                }
              />

              <SheetContent side="right">
                <div className="mt-16 flex flex-col gap-5 px-6">
                  {NAVIGATION.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      className="text-lg font-medium"
                    >
                      {item.label}
                    </Link>
                  ))}

                  <Link href="/contact" className="mt-6">
                    <Button className="w-full">Book Now</Button>
                  </Link>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </Container>
    </header>
  );
}
