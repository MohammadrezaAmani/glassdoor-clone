"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Sarah Chen",
    role: "Software Engineer",
    company: "Google",
    avatar:
      "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face",
    rating: 5,
    text: "Glassdoor helped me understand the real culture at Google before I applied. The salary insights were spot-on and gave me confidence during negotiations.",
    category: "Job Search Success",
  },
  {
    name: "Michael Rodriguez",
    role: "Product Manager",
    company: "Microsoft",
    avatar:
      "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
    rating: 5,
    text: "The anonymous reviews gave me insider knowledge about team dynamics and growth opportunities. I landed my dream PM role thanks to the preparation.",
    category: "Career Growth",
  },
  {
    name: "Emily Johnson",
    role: "Data Scientist",
    company: "Amazon",
    avatar:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face",
    rating: 5,
    text: "I discovered I was underpaid by $25K! Used Glassdoor's salary data to negotiate a raise and got promoted within 6 months.",
    category: "Salary Negotiation",
  },
  {
    name: "David Park",
    role: "Marketing Director",
    company: "Salesforce",
    avatar:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face",
    rating: 5,
    text: "The interview questions section was a game-changer. I was prepared for every question and impressed my interviewers with my knowledge.",
    category: "Interview Success",
  },
  {
    name: "Jessica Wong",
    role: "UX Designer",
    company: "Apple",
    avatar:
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop&crop=face",
    rating: 5,
    text: "Reading real employee experiences helped me choose between three job offers. I picked the company with the best work-life balance.",
    category: "Career Decision",
  },
  {
    name: "Alex Thompson",
    role: "DevOps Engineer",
    company: "Netflix",
    avatar:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
    rating: 5,
    text: "Glassdoor's community feature connected me with other professionals in my field. The networking opportunities have been invaluable.",
    category: "Professional Network",
  },
];

const successStats = [
  { number: "92%", label: "of users found their job search more effective" },
  { number: "87%", label: "successfully negotiated higher salaries" },
  { number: "94%", label: "felt more confident in interviews" },
  { number: "89%", label: "made better career decisions" },
];

export default function Testimonials() {
  return (
    <section className="py-16 bg-gradient-to-br from-gray-50 to-green-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Success stories from our community
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            See how professionals like you have advanced their careers with
            insights from Glassdoor
          </p>
        </div>

        {/* Success Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
          {successStats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-3xl font-bold text-green-600 mb-2">
                {stat.number}
              </div>
              <div className="text-sm text-gray-600 leading-tight">
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {testimonials.map((testimonial, index) => (
            <Card
              key={index}
              className="bg-white hover:shadow-lg transition-shadow"
            >
              <CardContent className="p-6">
                <div className="flex items-start mb-4">
                  <Quote className="w-6 h-6 text-green-600 mr-2 flex-shrink-0 mt-1" />
                  <p className="text-gray-700 italic leading-relaxed">
                    &quot;{testimonial.text}&quot;
                  </p>
                </div>

                <div className="flex items-center mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-4 h-4 ${
                        i < testimonial.rating
                          ? "text-yellow-400 fill-current"
                          : "text-gray-300"
                      }`}
                    />
                  ))}
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <Avatar className="w-10 h-10 mr-3">
                      <AvatarImage
                        src={testimonial.avatar}
                        alt={testimonial.name}
                      />
                      <AvatarFallback>
                        {testimonial.name
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <div className="font-semibold text-gray-900">
                        {testimonial.name}
                      </div>
                      <div className="text-sm text-gray-600">
                        {testimonial.role} at {testimonial.company}
                      </div>
                    </div>
                  </div>
                  <Badge variant="secondary" className="text-xs">
                    {testimonial.category}
                  </Badge>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center bg-white rounded-lg p-8 shadow-sm">
          <h3 className="text-2xl font-bold text-gray-900 mb-4">
            Ready to unlock your career potential?
          </h3>
          <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
            Join millions of professionals who trust Glassdoor to make informed
            career decisions. Get access to exclusive insights, salary data, and
            job opportunities.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-green-600 hover:bg-green-700 text-white font-semibold py-3 px-8 rounded-lg transition-colors">
              Start Your Journey
            </button>
            <button className="border border-green-600 text-green-600 hover:bg-green-50 font-semibold py-3 px-8 rounded-lg transition-colors">
              Browse Companies
            </button>
          </div>
        </div>

        {/* Trust Indicators */}
        <div className="mt-12 text-center">
          <p className="text-gray-500 mb-4">Trusted by professionals at</p>
          <div className="flex flex-wrap justify-center items-center gap-8 opacity-60">
            {[
              "Google",
              "Microsoft",
              "Apple",
              "Amazon",
              "Meta",
              "Netflix",
              "Tesla",
              "Salesforce",
            ].map((company, index) => (
              <div key={index} className="text-lg font-semibold text-gray-400">
                {company}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
