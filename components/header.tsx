"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X, Bell } from "lucide-react";
import { Button } from "@/components/ui/button";

import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center">
            <Link href="/" className="flex-shrink-0">
              <div className="text-2xl font-bold text-green-600">glassdoor</div>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <NavigationMenu className="hidden lg:flex">
            <NavigationMenuList>
              <NavigationMenuItem>
                <NavigationMenuTrigger className="text-gray-700 hover:text-green-600">
                  Community
                </NavigationMenuTrigger>
                <NavigationMenuContent>
                  <div className="w-[400px] p-4">
                    <div className="grid gap-3">
                      <div className="grid gap-1">
                        <h4 className="font-medium leading-none">
                          Your work people are here
                        </h4>
                        <p className="text-sm text-muted-foreground">
                          Connect anonymously with professionals about work,
                          pay, life and more.
                        </p>
                      </div>
                      <Button className="w-full bg-green-600 hover:bg-green-700">
                        Start using Glassdoor
                      </Button>
                    </div>
                  </div>
                </NavigationMenuContent>
              </NavigationMenuItem>

              <NavigationMenuItem>
                <NavigationMenuTrigger className="text-gray-700 hover:text-green-600">
                  Jobs
                </NavigationMenuTrigger>
                <NavigationMenuContent>
                  <div className="w-[400px] p-4">
                    <div className="grid gap-3">
                      <div className="grid gap-1">
                        <h4 className="font-medium leading-none">
                          Find the right job
                        </h4>
                        <p className="text-sm text-muted-foreground">
                          Millions of jobs. Search by what matters to you and
                          find the one that&apos;s right for you.
                        </p>
                      </div>
                      <Button className="w-full bg-green-600 hover:bg-green-700">
                        Start using Glassdoor
                      </Button>
                    </div>
                  </div>
                </NavigationMenuContent>
              </NavigationMenuItem>

              <NavigationMenuItem>
                <NavigationMenuTrigger className="text-gray-700 hover:text-green-600">
                  Companies
                </NavigationMenuTrigger>
                <NavigationMenuContent>
                  <div className="w-[400px] p-4">
                    <div className="grid gap-3">
                      <div className="grid gap-1">
                        <h4 className="font-medium leading-none">
                          Read millions of reviews
                        </h4>
                        <p className="text-sm text-muted-foreground">
                          Read anonymous reviews on over 600,000 companies
                          worldwide from the people that work there.
                        </p>
                      </div>
                      <Button className="w-full bg-green-600 hover:bg-green-700">
                        Start using Glassdoor
                      </Button>
                    </div>
                  </div>
                </NavigationMenuContent>
              </NavigationMenuItem>

              <NavigationMenuItem>
                <NavigationMenuTrigger className="text-gray-700 hover:text-green-600">
                  Salaries
                </NavigationMenuTrigger>
                <NavigationMenuContent>
                  <div className="w-[400px] p-4">
                    <div className="grid gap-3">
                      <div className="grid gap-1">
                        <h4 className="font-medium leading-none">
                          Compare salaries
                        </h4>
                        <p className="text-sm text-muted-foreground">
                          Are you paid fairly? Get a free, personalized salary
                          estimate and compare with millions of salaries.
                        </p>
                      </div>
                      <Button className="w-full bg-green-600 hover:bg-green-700">
                        Start using Glassdoor
                      </Button>
                    </div>
                  </div>
                </NavigationMenuContent>
              </NavigationMenuItem>

              <NavigationMenuItem>
                <NavigationMenuTrigger className="text-gray-700 hover:text-green-600">
                  For Employers
                </NavigationMenuTrigger>
                <NavigationMenuContent>
                  <div className="w-[500px] p-4">
                    <div className="grid gap-3">
                      <NavigationMenuLink asChild>
                        <Link
                          href="#"
                          className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground"
                        >
                          <div className="text-sm font-medium leading-none">
                            Unlock free employer profile
                          </div>
                          <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">
                            Find out how employers everywhere are using
                            Glassdoor to attract the right talent.
                          </p>
                        </Link>
                      </NavigationMenuLink>
                      <NavigationMenuLink asChild>
                        <Link
                          href="#"
                          className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground"
                        >
                          <div className="text-sm font-medium leading-none">
                            Sign in to employer center
                          </div>
                          <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">
                            Manage your company profile, view analytics, and
                            respond to reviews.
                          </p>
                        </Link>
                      </NavigationMenuLink>
                    </div>
                  </div>
                </NavigationMenuContent>
              </NavigationMenuItem>
            </NavigationMenuList>
          </NavigationMenu>

          {/* Right side actions */}
          <div className="flex items-center space-x-4">
            {/* Notifications */}
            <Button variant="ghost" size="icon" className="hidden lg:flex">
              <Bell className="h-5 w-5" />
            </Button>

            {/* For Employers link */}
            <Link
              href="#"
              className="hidden lg:block text-sm text-gray-700 hover:text-green-600"
            >
              For Employers
            </Link>

            {/* Sign In */}
            <Button variant="outline" className="hidden sm:flex">
              Sign In
            </Button>

            {/* Mobile menu button */}
            <Button
              variant="ghost"
              size="icon"
              className="lg:hidden"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </Button>
          </div>
        </div>

        {/* Mobile menu */}
        {isMenuOpen && (
          <div className="lg:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-white border-t">
              <Link
                href="#"
                className="block px-3 py-2 text-base font-medium text-gray-700 hover:text-green-600"
              >
                Community
              </Link>
              <Link
                href="#"
                className="block px-3 py-2 text-base font-medium text-gray-700 hover:text-green-600"
              >
                Jobs
              </Link>
              <Link
                href="#"
                className="block px-3 py-2 text-base font-medium text-gray-700 hover:text-green-600"
              >
                Companies
              </Link>
              <Link
                href="#"
                className="block px-3 py-2 text-base font-medium text-gray-700 hover:text-green-600"
              >
                Salaries
              </Link>
              <Link
                href="#"
                className="block px-3 py-2 text-base font-medium text-gray-700 hover:text-green-600"
              >
                For Employers
              </Link>
              <div className="px-3 py-2">
                <Button className="w-full">Sign In</Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
