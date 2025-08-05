"use client";

import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Briefcase,
  Code,
  Users,
  TrendingUp,
  Heart,
  Calculator,
  Megaphone,
  Wrench
} from "lucide-react";

const jobCategories = [
  {
    title: "Flexible Jobs",
    icon: <Briefcase className="w-5 h-5" />,
    jobs: [
      "Data entry work from home jobs",
      "Customer service work from home jobs",
      "Copywriter work from home jobs",
      "Project manager work from home jobs",
      "Accountant work from home jobs"
    ]
  },
  {
    title: "Tech Jobs",
    icon: <Code className="w-5 h-5" />,
    jobs: [
      "Software engineer jobs",
      "Data scientist jobs",
      "Product manager jobs",
      "UX designer jobs",
      "DevOps engineer jobs"
    ]
  },
  {
    title: "Popular Companies",
    icon: <TrendingUp className="w-5 h-5" />,
    jobs: [
      "Google jobs",
      "Microsoft jobs",
      "Amazon jobs",
      "Apple jobs",
      "Meta jobs"
    ]
  },
  {
    title: "Healthcare Jobs",
    icon: <Heart className="w-5 h-5" />,
    jobs: [
      "Registered nurse jobs",
      "Medical assistant jobs",
      "Pharmacist jobs",
      "Physical therapist jobs",
      "Healthcare administrator jobs"
    ]
  }
];

const salaryRanges = [
  { range: "$100K+", count: "2.3M", color: "bg-green-100 text-green-700" },
  { range: "$80K+", count: "4.1M", color: "bg-blue-100 text-blue-700" },
  { range: "$60K+", count: "6.8M", color: "bg-purple-100 text-purple-700" },
  { range: "$40K+", count: "9.2M", color: "bg-orange-100 text-orange-700" },
];

export default function SearchInspiration() {
  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Start your search
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Need some inspiration? See what millions of people are looking for on Glassdoor today.
          </p>
        </div>

        {/* Job Categories Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {jobCategories.map((category, index) => (
            <Card key={index} className="hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="flex items-center mb-4">
                  <div className="p-2 bg-green-100 rounded-lg mr-3">
                    {category.icon}
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900">
                    {category.title}
                  </h3>
                </div>
                <ul className="space-y-2">
                  {category.jobs.map((job, jobIndex) => (
                    <li key={jobIndex}>
                      <Link
                        href="#"
                        className="text-sm text-gray-600 hover:text-green-600 hover:underline block"
                      >
                        {job}
                      </Link>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Salary Insights */}
        <div className="bg-white rounded-lg p-8 shadow-sm">
          <div className="text-center mb-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-2">
              Explore salaries by range
            </h3>
            <p className="text-gray-600">
              Discover what you could be earning in your field
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            {salaryRanges.map((salary, index) => (
              <div
                key={index}
                className="text-center p-4 rounded-lg border hover:shadow-md transition-shadow cursor-pointer"
              >
                <div className="text-2xl font-bold text-gray-900 mb-1">
                  {salary.range}
                </div>
                <Badge variant="secondary" className={salary.color}>
                  {salary.count} jobs
                </Badge>
              </div>
            ))}
          </div>

          {/* Popular Searches */}
          <div className="border-t pt-8">
            <h4 className="text-lg font-semibold text-gray-900 mb-4">
              Popular job searches
            </h4>
            <div className="flex flex-wrap gap-2">
              {[
                "Remote jobs",
                "Part-time jobs",
                "Entry level jobs",
                "High paying jobs",
                "Work from home",
                "No experience required",
                "Immediate start",
                "Contract work",
                "Full-time jobs",
                "Internships"
              ].map((tag, index) => (
                <Badge
                  key={index}
                  variant="outline"
                  className="cursor-pointer hover:bg-green-50 hover:border-green-300"
                >
                  {tag}
                </Badge>
              ))}
            </div>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-12">
          <div className="text-center">
            <div className="text-3xl font-bold text-green-600 mb-2">120M+</div>
            <div className="text-gray-600">Company reviews</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-green-600 mb-2">2.3M+</div>
            <div className="text-gray-600">Job listings</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-green-600 mb-2">600K+</div>
            <div className="text-gray-600">Companies</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-green-600 mb-2">73M+</div>
            <div className="text-gray-600">Salary reports</div>
          </div>
        </div>
      </div>
    </section>
  );
}
