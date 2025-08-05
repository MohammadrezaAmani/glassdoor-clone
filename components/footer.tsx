"use client";

import Link from "next/link";
import { Separator } from "@/components/ui/separator";
import { Facebook, Twitter, Instagram, Linkedin, Youtube } from "lucide-react";

const footerSections = [
  {
    title: "Job seekers",
    links: [
      "Browse jobs",
      "Browse companies",
      "Salary tools",
      "Career advice",
      "Resume help",
      "Upload your resume",
      "Job alerts",
      "Find salaries",
    ],
  },
  {
    title: "Employers",
    links: [
      "Post a job",
      "Employer branding",
      "Advertise with us",
      "Employer blog",
      "Engineering blog",
      "Hire with diversity",
      "Post your review",
    ],
  },
  {
    title: "Community",
    links: [
      "Guidelines",
      "Terms of use",
      "Privacy center",
      "Ad choices",
      "Help center",
      "Work in progress blog",
    ],
  },
  {
    title: "Press",
    links: [
      "Become an expert",
      "Press center",
      "Investor relations",
      "News",
      "Research",
    ],
  },
];

const popularJobs = [
  "Account Executive jobs",
  "Accountant jobs",
  "Administrative Assistant jobs",
  "Business Analyst jobs",
  "Customer Service Rep jobs",
  "Data Analyst jobs",
  "Delivery Driver jobs",
  "Executive Assistant jobs",
  "Graphic Designer jobs",
  "Human Resources jobs",
  "Marketing Manager jobs",
  "Operations Manager jobs",
  "Product Manager jobs",
  "Project Manager jobs",
  "Recruiter jobs",
  "Sales Associate jobs",
  "Sales Representative jobs",
  "Software Engineer jobs",
  "Teacher jobs",
  "Web Developer jobs",
];

const popularCompanies = [
  "Amazon jobs",
  "Apple jobs",
  "Facebook jobs",
  "Google jobs",
  "Microsoft jobs",
  "Netflix jobs",
  "Salesforce jobs",
  "Tesla jobs",
  "Uber jobs",
  "Walmart jobs",
];

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Main footer content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {footerSections.map((section, index) => (
            <div key={index}>
              <h3 className="text-sm font-semibold uppercase tracking-wider mb-4">
                {section.title}
              </h3>
              <ul className="space-y-2">
                {section.links.map((link, linkIndex) => (
                  <li key={linkIndex}>
                    <Link
                      href="#"
                      className="text-gray-300 hover:text-white text-sm transition-colors"
                    >
                      {link}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <Separator className="bg-gray-700 mb-8" />

        {/* Popular jobs section */}
        <div className="mb-8">
          <h3 className="text-lg font-semibold mb-4">
            Popular jobs on Glassdoor
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-4 gap-y-2">
            {popularJobs.map((job, index) => (
              <Link
                key={index}
                href="#"
                className="text-gray-300 hover:text-white text-sm transition-colors"
              >
                {job}
              </Link>
            ))}
          </div>
        </div>

        <Separator className="bg-gray-700 mb-8" />

        {/* Popular companies section */}
        <div className="mb-8">
          <h3 className="text-lg font-semibold mb-4">
            Popular companies on Glassdoor
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-x-4 gap-y-2">
            {popularCompanies.map((company, index) => (
              <Link
                key={index}
                href="#"
                className="text-gray-300 hover:text-white text-sm transition-colors"
              >
                {company}
              </Link>
            ))}
          </div>
        </div>

        <Separator className="bg-gray-700 mb-8" />

        {/* Bottom section */}
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="flex items-center mb-4 md:mb-0">
            <div className="text-xl font-bold text-green-400 mr-8">
              glassdoor
            </div>
            <div className="text-sm text-gray-400">
              © 2008-2024, Glassdoor LLC. &quot;Glassdoor&quot; and logo are
              registered trademarks of Glassdoor LLC
            </div>
          </div>

          {/* Social media links */}
          <div className="flex space-x-4">
            <Link
              href="#"
              className="text-gray-400 hover:text-white transition-colors"
            >
              <Facebook className="w-5 h-5" />
            </Link>
            <Link
              href="#"
              className="text-gray-400 hover:text-white transition-colors"
            >
              <Twitter className="w-5 h-5" />
            </Link>
            <Link
              href="#"
              className="text-gray-400 hover:text-white transition-colors"
            >
              <Instagram className="w-5 h-5" />
            </Link>
            <Link
              href="#"
              className="text-gray-400 hover:text-white transition-colors"
            >
              <Linkedin className="w-5 h-5" />
            </Link>
            <Link
              href="#"
              className="text-gray-400 hover:text-white transition-colors"
            >
              <Youtube className="w-5 h-5" />
            </Link>
          </div>
        </div>

        {/* Language selector */}
        <div className="mt-8 pt-8 border-t border-gray-700">
          <div className="flex flex-col md:flex-row justify-between items-center text-sm text-gray-400">
            <div className="mb-4 md:mb-0">
              <span className="mr-4">Choose your language:</span>
              <select className="bg-gray-800 border border-gray-600 rounded px-3 py-1 text-gray-300">
                <option>English (US)</option>
                <option>English (UK)</option>
                <option>Français</option>
                <option>Deutsch</option>
                <option>Español</option>
              </select>
            </div>
            <div className="flex space-x-6">
              <Link href="#" className="hover:text-white transition-colors">
                Help Center
              </Link>
              <Link href="#" className="hover:text-white transition-colors">
                Terms of Use
              </Link>
              <Link href="#" className="hover:text-white transition-colors">
                Privacy Policy
              </Link>
              <Link href="#" className="hover:text-white transition-colors">
                Ad Choices
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
