"use client";

import Link from "next/link";
import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Star } from "lucide-react";

const featuredCompanies = [
  {
    name: "Google",
    logo: "https://logo.clearbit.com/google.com",
    rating: 4.4,
    reviewCount: "45,123",
    salaryRange: "$120K - $280K",
    description: "Search the world's information",
    openJobs: 2834,
    category: "Technology",
  },
  {
    name: "Microsoft",
    logo: "https://logo.clearbit.com/microsoft.com",
    rating: 4.3,
    reviewCount: "32,456",
    salaryRange: "$110K - $250K",
    description: "Empower every person and organization",
    openJobs: 1923,
    category: "Technology",
  },
  {
    name: "Apple",
    logo: "https://logo.clearbit.com/apple.com",
    rating: 4.2,
    reviewCount: "28,789",
    salaryRange: "$125K - $300K",
    description: "Think different",
    openJobs: 1456,
    category: "Technology",
  },
  {
    name: "Amazon",
    logo: "https://logo.clearbit.com/amazon.com",
    rating: 3.9,
    reviewCount: "67,891",
    salaryRange: "$95K - $220K",
    description: "Earth's most customer-centric company",
    openJobs: 3567,
    category: "E-commerce",
  },
  {
    name: "Meta",
    logo: "https://logo.clearbit.com/meta.com",
    rating: 4.1,
    reviewCount: "19,234",
    salaryRange: "$130K - $290K",
    description: "Connect the world",
    openJobs: 892,
    category: "Technology",
  },
  {
    name: "Netflix",
    logo: "https://logo.clearbit.com/netflix.com",
    rating: 4.0,
    reviewCount: "8,567",
    salaryRange: "$115K - $275K",
    description: "Entertainment for everyone",
    openJobs: 234,
    category: "Entertainment",
  },
  {
    name: "Tesla",
    logo: "https://logo.clearbit.com/tesla.com",
    rating: 3.8,
    reviewCount: "12,345",
    salaryRange: "$90K - $200K",
    description: "Accelerating sustainable transport",
    openJobs: 1789,
    category: "Automotive",
  },
  {
    name: "Salesforce",
    logo: "https://logo.clearbit.com/salesforce.com",
    rating: 4.2,
    reviewCount: "15,678",
    salaryRange: "$105K - $240K",
    description: "Customer success platform",
    openJobs: 567,
    category: "Technology",
  },
];

const companyCategories = [
  { name: "Technology", count: 45678, color: "bg-blue-100 text-blue-700" },
  { name: "Healthcare", count: 23456, color: "bg-green-100 text-green-700" },
  { name: "Finance", count: 18934, color: "bg-purple-100 text-purple-700" },
  { name: "Retail", count: 16789, color: "bg-orange-100 text-orange-700" },
  { name: "Manufacturing", count: 12345, color: "bg-gray-100 text-gray-700" },
  { name: "Education", count: 9876, color: "bg-yellow-100 text-yellow-700" },
];

export default function FeaturedCompanies() {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Explore top companies
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Discover what it&apos;s really like to work at the world&apos;s
            leading companies through authentic employee reviews and insights.
          </p>
        </div>

        {/* Company Categories */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {companyCategories.map((category, index) => (
            <Badge
              key={index}
              variant="secondary"
              className={`cursor-pointer hover:shadow-md transition-shadow px-4 py-2 ${category.color}`}
            >
              {category.name} ({category.count.toLocaleString()})
            </Badge>
          ))}
        </div>

        {/* Featured Companies Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {featuredCompanies.map((company, index) => (
            <Card
              key={index}
              className="hover:shadow-lg transition-shadow group cursor-pointer"
            >
              <CardContent className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center">
                    <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center mr-3 overflow-hidden">
                      <Image
                        src={company.logo}
                        alt={`${company.name} logo`}
                        width={32}
                        height={32}
                        className="w-8 h-8 object-contain"
                        onError={(e) => {
                          const target = e.target as HTMLImageElement;
                          target.src = `data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32"><rect width="32" height="32" fill="%23f3f4f6"/><text x="50%" y="50%" text-anchor="middle" dy="0.3em" fill="%236b7280" font-size="12">${company.name.charAt(0)}</text></svg>`;
                        }}
                      />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900 group-hover:text-green-600 transition-colors">
                        {company.name}
                      </h3>
                      <Badge variant="outline" className="text-xs mt-1">
                        {company.category}
                      </Badge>
                    </div>
                  </div>
                </div>

                <p className="text-sm text-gray-600 mb-4 line-clamp-2">
                  {company.description}
                </p>

                <div className="space-y-3">
                  <div className="flex items-center">
                    <div className="flex items-center mr-2">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`w-4 h-4 ${
                            i < Math.floor(company.rating)
                              ? "text-yellow-400 fill-current"
                              : i < company.rating
                                ? "text-yellow-400 fill-current opacity-50"
                                : "text-gray-300"
                          }`}
                        />
                      ))}
                    </div>
                    <span className="text-sm font-medium text-gray-900">
                      {company.rating}
                    </span>
                    <span className="text-sm text-gray-500 ml-1">
                      ({company.reviewCount} reviews)
                    </span>
                  </div>

                  <div className="text-sm text-gray-600">
                    <div className="flex justify-between items-center">
                      <span>Salary range:</span>
                      <span className="font-medium text-gray-900">
                        {company.salaryRange}
                      </span>
                    </div>
                  </div>

                  <div className="pt-2 border-t border-gray-100">
                    <Link
                      href="#"
                      className="text-sm text-green-600 hover:text-green-700 font-medium"
                    >
                      {company.openJobs.toLocaleString()} open jobs →
                    </Link>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Stats section */}
        <div className="bg-gradient-to-r from-green-50 to-blue-50 rounded-lg p-8">
          <div className="text-center mb-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-2">
              Why millions trust Glassdoor
            </h3>
            <p className="text-gray-600">
              Real insights from real employees help you make better career
              decisions
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg
                  className="w-8 h-8 text-green-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                  />
                </svg>
              </div>
              <h4 className="text-lg font-semibold text-gray-900 mb-2">
                120M+ Reviews
              </h4>
              <p className="text-gray-600">
                Authentic company reviews from current and former employees
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg
                  className="w-8 h-8 text-blue-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1"
                  />
                </svg>
              </div>
              <h4 className="text-lg font-semibold text-gray-900 mb-2">
                73M+ Salaries
              </h4>
              <p className="text-gray-600">
                Real salary data to help you understand what you&apos;re worth
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg
                  className="w-8 h-8 text-purple-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2-2v2m8 0V6a2 2 0 012 2v6a2 2 0 01-2 2H8a2 2 0 01-2-2V8a2 2 0 012-2V6"
                  />
                </svg>
              </div>
              <h4 className="text-lg font-semibold text-gray-900 mb-2">
                2.3M+ Jobs
              </h4>
              <p className="text-gray-600">
                Find opportunities that match your skills and interests
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
