"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Facebook, Eye, EyeOff } from "lucide-react";

export default function HeroSection() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isSignUp, setIsSignUp] = useState(true);

  return (
    <section className="bg-gradient-to-br from-green-50 via-white to-blue-50 py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left side - Hero content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <h1 className="text-4xl lg:text-6xl font-bold text-gray-900 leading-tight">
                Your work people are here
              </h1>
              <p className="text-lg text-gray-600 max-w-lg">
                We&apos;re serving up trusted insights and anonymous
                conversation, so you&apos;ll have the goods you need to succeed.
              </p>
            </div>

            {/* Features list */}
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center">
                  <div className="w-2 h-2 bg-green-600 rounded-full"></div>
                </div>
                <span className="text-gray-700 font-medium">
                  Join your work community
                </span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center">
                  <div className="w-2 h-2 bg-green-600 rounded-full"></div>
                </div>
                <span className="text-gray-700 font-medium">
                  Find and apply to jobs
                </span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center">
                  <div className="w-2 h-2 bg-green-600 rounded-full"></div>
                </div>
                <span className="text-gray-700 font-medium">
                  Search company reviews
                </span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center">
                  <div className="w-2 h-2 bg-green-600 rounded-full"></div>
                </div>
                <span className="text-gray-700 font-medium">
                  Compare salaries
                </span>
              </div>
            </div>
          </div>

          {/* Right side - Sign up form */}
          <div className="flex justify-center lg:justify-end">
            <Card className="w-full max-w-md bg-white shadow-lg">
              <CardContent className="p-8">
                <div className="space-y-6">
                  <div className="text-center">
                    <h2 className="text-2xl font-bold text-gray-900 mb-2">
                      {isSignUp ? "Get ahead with Glassdoor" : "Welcome back"}
                    </h2>
                    <p className="text-sm text-gray-600">
                      {isSignUp
                        ? "By continuing, you agree to our Terms of Use and Privacy Policy."
                        : "Sign in to your Glassdoor account"}
                    </p>
                  </div>

                  {/* Social login buttons */}
                  <div className="space-y-3">
                    <Button
                      variant="outline"
                      className="w-full flex items-center justify-center space-x-2 h-12 border-gray-300 hover:bg-gray-50"
                    >
                      <svg className="w-5 h-5" viewBox="0 0 24 24">
                        <path
                          fill="#4285F4"
                          d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                        />
                        <path
                          fill="#34A853"
                          d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                        />
                        <path
                          fill="#FBBC05"
                          d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                        />
                        <path
                          fill="#EA4335"
                          d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                        />
                      </svg>
                      <span>Continue with Google</span>
                    </Button>

                    <Button
                      variant="outline"
                      className="w-full flex items-center justify-center space-x-2 h-12 border-gray-300 hover:bg-gray-50"
                    >
                      <Facebook className="w-5 h-5 text-blue-600" />
                      <span>Continue with Facebook</span>
                    </Button>

                    <Button
                      variant="outline"
                      className="w-full flex items-center justify-center space-x-2 h-12 border-gray-300 hover:bg-gray-50"
                    >
                      <svg
                        className="w-5 h-5"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                      >
                        <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 6.624 5.367 11.99 11.988 11.99s11.99-5.366 11.99-11.99C24.007 5.367 18.64.001 12.017.001zM8.948 16.93c-.055-.066-.111-.156-.111-.156-.952-1.274-1.519-2.867-1.519-4.593 0-4.198 3.403-7.6 7.6-7.6s7.6 3.402 7.6 7.6c0 1.726-.567 3.319-1.519 4.593 0 0-.056.09-.111.156-.952 1.133-2.317 1.848-3.858 1.848-1.541 0-2.906-.715-3.858-1.848-.044-.055-.089-.111-.134-.178-.044-.055-.089-.111-.134-.178-.67-.804-1.074-1.848-1.074-2.987 0-2.584 2.094-4.677 4.677-4.677s4.677 2.093 4.677 4.677c0 1.139-.404 2.183-1.074 2.987-.045.067-.09.123-.134.178z" />
                      </svg>
                      <span>Continue with Apple</span>
                    </Button>
                  </div>

                  <div className="relative">
                    <div className="absolute inset-0 flex items-center">
                      <Separator className="w-full" />
                    </div>
                    <div className="relative flex justify-center text-xs uppercase">
                      <span className="bg-white px-2 text-gray-500">or</span>
                    </div>
                  </div>

                  {/* Email/Password form */}
                  <div className="space-y-4">
                    <div>
                      <Input
                        type="email"
                        placeholder="Enter email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="h-12"
                      />
                    </div>

                    {!isSignUp && (
                      <div className="relative">
                        <Input
                          type={showPassword ? "text" : "password"}
                          placeholder="Enter password"
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                          className="h-12 pr-10"
                        />
                        <button
                          type="button"
                          className="absolute inset-y-0 right-0 pr-3 flex items-center"
                          onClick={() => setShowPassword(!showPassword)}
                        >
                          {showPassword ? (
                            <EyeOff className="h-4 w-4 text-gray-400" />
                          ) : (
                            <Eye className="h-4 w-4 text-gray-400" />
                          )}
                        </button>
                      </div>
                    )}

                    <Button className="w-full h-12 bg-green-600 hover:bg-green-700">
                      {isSignUp ? "Continue with email" : "Sign In"}
                    </Button>
                  </div>

                  {/* Toggle between sign up and sign in */}
                  <div className="text-center">
                    <button
                      onClick={() => setIsSignUp(!isSignUp)}
                      className="text-sm text-green-600 hover:text-green-700 font-medium"
                    >
                      {isSignUp
                        ? "Already have an account? Sign in"
                        : "Don't have an account? Sign up"}
                    </button>
                  </div>

                  {/* Terms */}
                  <div className="text-center">
                    <p className="text-xs text-gray-500">
                      By continuing, you agree to our{" "}
                      <a href="#" className="text-green-600 hover:underline">
                        Terms of Use
                      </a>{" "}
                      and{" "}
                      <a href="#" className="text-green-600 hover:underline">
                        Privacy Policy
                      </a>
                      .
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
