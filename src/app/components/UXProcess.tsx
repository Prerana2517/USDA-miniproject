import { useState } from "react";
import { Users, Target, Workflow, TestTube, Lightbulb, FileText } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";

export function UXProcess() {
  return (
    <div className="min-h-screen bg-gray-50 pb-20 md:pb-8">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-600 to-pink-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <h1 className="text-4xl font-bold mb-4">UX Design Life Cycle</h1>
          <p className="text-lg text-white/90 max-w-3xl">
            Complete redesign of SkillShare - A skill-sharing platform for hobbyists, focusing on
            Discovery and Booking user flows
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Tabs defaultValue="discovery" className="space-y-8">
          <TabsList className="grid w-full grid-cols-2 lg:grid-cols-5 gap-2">
            <TabsTrigger value="discovery">1. Discovery</TabsTrigger>
            <TabsTrigger value="define">2. Define</TabsTrigger>
            <TabsTrigger value="design">3. Design</TabsTrigger>
            <TabsTrigger value="implement">4. Implement</TabsTrigger>
            <TabsTrigger value="test">5. Test</TabsTrigger>
          </TabsList>

          {/* Phase 1: Discovery */}
          <TabsContent value="discovery" className="space-y-6">
            <div className="bg-white rounded-xl border p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center">
                  <Lightbulb className="w-6 h-6 text-purple-600" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-gray-900">Phase 1: Discovery</h2>
                  <p className="text-gray-600">Understanding users, goals, and context</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
                <div className="border rounded-lg p-5">
                  <h3 className="font-bold text-gray-900 mb-3">Contextual Enquiry</h3>
                  <p className="text-sm text-gray-700 mb-4">
                    Observed users in natural environments - community centers, maker spaces, and
                    online forums where people seek learning opportunities.
                  </p>
                  <div className="bg-purple-50 p-3 rounded text-sm">
                    <strong>Key Finding:</strong> Users struggle to find local, hands-on workshops
                    that match their schedule and skill level.
                  </div>
                </div>

                <div className="border rounded-lg p-5">
                  <h3 className="font-bold text-gray-900 mb-3">User Interviews</h3>
                  <p className="text-sm text-gray-700 mb-4">
                    Conducted 15 interviews with hobbyists aged 25-45 who actively seek skill-based
                    workshops.
                  </p>
                  <div className="bg-purple-50 p-3 rounded text-sm space-y-2">
                    <div>
                      <strong>Pain Point 1:</strong> "I want to know exactly what I'll learn"
                    </div>
                    <div>
                      <strong>Pain Point 2:</strong> "Booking process is often confusing"
                    </div>
                  </div>
                </div>

                <div className="border rounded-lg p-5">
                  <h3 className="font-bold text-gray-900 mb-3">Competitive Analysis</h3>
                  <p className="text-sm text-gray-700 mb-4">
                    Analyzed Meetup, Eventbrite, ClassPass, and Airbnb Experiences.
                  </p>
                  <div className="bg-purple-50 p-3 rounded text-sm">
                    <strong>Opportunity:</strong> Competitors lack clear skill progression paths and
                    detailed workshop previews focused on learning outcomes.
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl border p-6">
              <h3 className="font-bold text-gray-900 mb-4">Research Insights</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex gap-3">
                  <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center shrink-0">
                    ✓
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">Trust Signals Matter</p>
                    <p className="text-sm text-gray-600">
                      Users want to see instructor credentials, reviews, and past work
                    </p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center shrink-0">
                    ✓
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">Clear Learning Outcomes</p>
                    <p className="text-sm text-gray-600">
                      Specific skills and materials must be listed upfront
                    </p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center shrink-0">
                    ✓
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">Mobile-First Experience</p>
                    <p className="text-sm text-gray-600">
                      65% of users browse workshops on mobile devices during commute
                    </p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center shrink-0">
                    ✓
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">Simplified Booking</p>
                    <p className="text-sm text-gray-600">
                      Users abandon if booking takes more than 3 steps
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </TabsContent>

          {/* Phase 2: Define */}
          <TabsContent value="define" className="space-y-6">
            <div className="bg-white rounded-xl border p-6">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-pink-100 rounded-xl flex items-center justify-center">
                  <Users className="w-6 h-6 text-pink-600" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-gray-900">Phase 2: Define</h2>
                  <p className="text-gray-600">Personas, scenarios, and problem statements</p>
                </div>
              </div>

              {/* Personas */}
              <h3 className="text-xl font-bold text-gray-900 mb-4">User Personas</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                <div className="border rounded-xl p-6 bg-gradient-to-br from-blue-50 to-purple-50">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-16 h-16 bg-gradient-to-br from-blue-400 to-purple-400 rounded-full flex items-center justify-center text-white text-2xl font-bold">
                      A
                    </div>
                    <div>
                      <h4 className="font-bold text-lg text-gray-900">Alex Chen</h4>
                      <p className="text-sm text-gray-600">The Curious Explorer</p>
                    </div>
                  </div>
                  <div className="space-y-3 text-sm">
                    <div>
                      <strong className="text-gray-900">Age:</strong> 28
                    </div>
                    <div>
                      <strong className="text-gray-900">Occupation:</strong> Software Developer
                    </div>
                    <div>
                      <strong className="text-gray-900">Goals:</strong>
                      <ul className="list-disc list-inside mt-1 text-gray-700">
                        <li>Learn hands-on creative skills outside of tech</li>
                        <li>Meet like-minded people in the area</li>
                        <li>Try multiple hobbies before committing</li>
                      </ul>
                    </div>
                    <div>
                      <strong className="text-gray-900">Frustrations:</strong>
                      <ul className="list-disc list-inside mt-1 text-gray-700">
                        <li>Too many choices, hard to filter by actual interests</li>
                        <li>Unclear what beginner-level really means</li>
                        <li>Worried about wasting money on wrong workshop</li>
                      </ul>
                    </div>
                  </div>
                </div>

                <div className="border rounded-xl p-6 bg-gradient-to-br from-pink-50 to-orange-50">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-16 h-16 bg-gradient-to-br from-pink-400 to-orange-400 rounded-full flex items-center justify-center text-white text-2xl font-bold">
                      S
                    </div>
                    <div>
                      <h4 className="font-bold text-lg text-gray-900">Sarah Martinez</h4>
                      <p className="text-sm text-gray-600">The Skill Builder</p>
                    </div>
                  </div>
                  <div className="space-y-3 text-sm">
                    <div>
                      <strong className="text-gray-900">Age:</strong> 35
                    </div>
                    <div>
                      <strong className="text-gray-900">Occupation:</strong> Marketing Manager
                    </div>
                    <div>
                      <strong className="text-gray-900">Goals:</strong>
                      <ul className="list-disc list-inside mt-1 text-gray-700">
                        <li>Master specific skills (pottery, cooking)</li>
                        <li>Find progression from beginner to advanced</li>
                        <li>Build a collection of handmade items</li>
                      </ul>
                    </div>
                    <div>
                      <strong className="text-gray-900">Frustrations:</strong>
                      <ul className="list-disc list-inside mt-1 text-gray-700">
                        <li>Can't find follow-up classes with same instructor</li>
                        <li>Booking multiple workshops at once is tedious</li>
                        <li>No way to track learning progress</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>

              {/* Scenarios */}
              <h3 className="text-xl font-bold text-gray-900 mb-4">User Scenarios</h3>
              <div className="space-y-4">
                <div className="border-l-4 border-purple-600 bg-purple-50 p-4 rounded-r-lg">
                  <h4 className="font-bold text-gray-900 mb-2">Scenario 1: Weekend Discovery</h4>
                  <p className="text-sm text-gray-700">
                    Alex is browsing on Saturday morning looking for something fun to do next
                    weekend. They want to try pottery but have never done it before. They need to
                    quickly find beginner-friendly options nearby, see what they'll make, and book
                    with confidence.
                  </p>
                </div>
                <div className="border-l-4 border-pink-600 bg-pink-50 p-4 rounded-r-lg">
                  <h4 className="font-bold text-gray-900 mb-2">
                    Scenario 2: Skill Progression
                  </h4>
                  <p className="text-sm text-gray-700">
                    Sarah just completed an intro pottery class and loved it. She wants to continue
                    learning with the same instructor and find the next level workshop. She needs to
                    see her past workshops and easily discover related advanced classes.
                  </p>
                </div>
              </div>
            </div>

            {/* Problem Statement */}
            <div className="bg-gradient-to-br from-purple-600 to-pink-600 rounded-xl p-8 text-white">
              <h3 className="text-2xl font-bold mb-4">Problem Statement</h3>
              <p className="text-lg leading-relaxed">
                Hobbyists seeking local skill-based workshops need a way to{" "}
                <strong className="underline">quickly discover relevant workshops</strong> with clear
                learning outcomes and <strong className="underline">book them effortlessly</strong>{" "}
                because current platforms have overwhelming choices, unclear skill levels, and
                complicated booking processes, leading to decision paralysis and abandoned bookings.
              </p>
            </div>
          </TabsContent>

          {/* Phase 3: Design */}
          <TabsContent value="design" className="space-y-6">
            <div className="bg-white rounded-xl border p-6">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center">
                  <Workflow className="w-6 h-6 text-orange-600" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-gray-900">Phase 3: Design</h2>
                  <p className="text-gray-600">User flows and prototyping</p>
                </div>
              </div>

              {/* User Flows */}
              <h3 className="text-xl font-bold text-gray-900 mb-4">Task Flows</h3>

              <div className="mb-8">
                <h4 className="font-bold text-gray-900 mb-3">Discovery Flow</h4>
                <div className="bg-gray-50 rounded-lg p-6">
                  <div className="flex flex-wrap items-center gap-3">
                    <div className="bg-purple-600 text-white px-4 py-2 rounded-lg font-medium text-sm">
                      Entry Point
                    </div>
                    <span className="text-gray-400">→</span>
                    <div className="bg-white border-2 border-purple-600 px-4 py-2 rounded-lg font-medium text-sm">
                      Browse Categories
                    </div>
                    <span className="text-gray-400">→</span>
                    <div className="bg-white border-2 border-purple-600 px-4 py-2 rounded-lg font-medium text-sm">
                      Filter by Level/Location
                    </div>
                    <span className="text-gray-400">→</span>
                    <div className="bg-white border-2 border-purple-600 px-4 py-2 rounded-lg font-medium text-sm">
                      View Workshop Grid
                    </div>
                    <span className="text-gray-400">→</span>
                    <div className="bg-purple-600 text-white px-4 py-2 rounded-lg font-medium text-sm">
                      Workshop Detail
                    </div>
                  </div>
                </div>
              </div>

              <div className="mb-8">
                <h4 className="font-bold text-gray-900 mb-3">Booking Flow</h4>
                <div className="bg-gray-50 rounded-lg p-6">
                  <div className="flex flex-wrap items-center gap-3">
                    <div className="bg-pink-600 text-white px-4 py-2 rounded-lg font-medium text-sm">
                      Workshop Detail
                    </div>
                    <span className="text-gray-400">→</span>
                    <div className="bg-white border-2 border-pink-600 px-4 py-2 rounded-lg font-medium text-sm">
                      Click "Book Now"
                    </div>
                    <span className="text-gray-400">→</span>
                    <div className="bg-white border-2 border-pink-600 px-4 py-2 rounded-lg font-medium text-sm">
                      Enter Personal Info
                    </div>
                    <span className="text-gray-400">→</span>
                    <div className="bg-white border-2 border-pink-600 px-4 py-2 rounded-lg font-medium text-sm">
                      Payment Details
                    </div>
                    <span className="text-gray-400">→</span>
                    <div className="bg-pink-600 text-white px-4 py-2 rounded-lg font-medium text-sm">
                      Confirmation
                    </div>
                  </div>
                </div>
              </div>

              {/* Design Decisions */}
              <h3 className="text-xl font-bold text-gray-900 mb-4">Key Design Decisions</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="border rounded-lg p-4">
                  <h4 className="font-bold text-gray-900 mb-2">Visual Hierarchy</h4>
                  <p className="text-sm text-gray-700">
                    Used card-based layouts with clear imagery, category badges, and prominent
                    ratings to help users quickly scan options.
                  </p>
                </div>
                <div className="border rounded-lg p-4">
                  <h4 className="font-bold text-gray-900 mb-2">Progressive Disclosure</h4>
                  <p className="text-sm text-gray-700">
                    Show essential info in grid view, reveal details on workshop page, minimize
                    steps in booking flow.
                  </p>
                </div>
                <div className="border rounded-lg p-4">
                  <h4 className="font-bold text-gray-900 mb-2">Trust Indicators</h4>
                  <p className="text-sm text-gray-700">
                    Instructor photos, star ratings, review counts, and "spots remaining" create
                    social proof and urgency.
                  </p>
                </div>
                <div className="border rounded-lg p-4">
                  <h4 className="font-bold text-gray-900 mb-2">Mobile-First Design</h4>
                  <p className="text-sm text-gray-700">
                    Bottom navigation, thumb-friendly tap targets, and simplified filters for
                    smaller screens.
                  </p>
                </div>
              </div>
            </div>
          </TabsContent>

          {/* Phase 4: Implement */}
          <TabsContent value="implement" className="space-y-6">
            <div className="bg-white rounded-xl border p-6">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
                  <FileText className="w-6 h-6 text-green-600" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-gray-900">Phase 4: Implement</h2>
                  <p className="text-gray-600">Design prototype iterations</p>
                </div>
              </div>

              <div className="space-y-6">
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-4">Iteration 1: Initial Prototype</h3>
                  <div className="bg-gray-50 rounded-lg p-6 mb-4">
                    <h4 className="font-bold text-gray-900 mb-3">What We Built:</h4>
                    <ul className="space-y-2 text-sm text-gray-700">
                      <li className="flex items-start gap-2">
                        <span className="text-green-600">✓</span>
                        <span>Basic workshop discovery with category filters</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-green-600">✓</span>
                        <span>Workshop detail page with instructor info</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-green-600">✓</span>
                        <span>Simple booking form with payment</span>
                      </li>
                    </ul>
                  </div>
                  <div className="bg-orange-50 border border-orange-200 rounded-lg p-4">
                    <h4 className="font-bold text-orange-900 mb-2">User Feedback:</h4>
                    <ul className="space-y-1 text-sm text-orange-900">
                      <li>• "I want to see what skills I'll actually learn"</li>
                      <li>• "The booking form feels long - can it be simpler?"</li>
                      <li>• "Need to see how many spots are left"</li>
                    </ul>
                  </div>
                </div>

                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-4">Iteration 2: Refined Prototype</h3>
                  <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-lg p-6 border-2 border-green-200">
                    <h4 className="font-bold text-gray-900 mb-3">Improvements Made:</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <strong className="text-green-900">Discovery Enhancements:</strong>
                        <ul className="mt-2 space-y-1 text-sm text-gray-700">
                          <li>• Added "Skills You'll Learn" section</li>
                          <li>• Included materials/equipment list</li>
                          <li>• Real-time availability indicator</li>
                          <li>• Improved search with multiple filters</li>
                        </ul>
                      </div>
                      <div>
                        <strong className="text-green-900">Booking Improvements:</strong>
                        <ul className="mt-2 space-y-1 text-sm text-gray-700">
                          <li>• Single-page booking form</li>
                          <li>• Sticky order summary sidebar</li>
                          <li>• Progress indicators</li>
                          <li>• Clear confirmation page</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
                  <h4 className="font-bold text-blue-900 mb-3">🎯 Current Prototype Features:</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 text-sm">
                    <div className="bg-white rounded-lg p-3">
                      <strong className="text-gray-900">Home Page</strong>
                      <p className="text-gray-600 text-xs mt-1">Hero, categories, featured workshops</p>
                    </div>
                    <div className="bg-white rounded-lg p-3">
                      <strong className="text-gray-900">Discovery</strong>
                      <p className="text-gray-600 text-xs mt-1">Search, filters, workshop grid</p>
                    </div>
                    <div className="bg-white rounded-lg p-3">
                      <strong className="text-gray-900">Workshop Detail</strong>
                      <p className="text-gray-600 text-xs mt-1">Full info, skills, availability</p>
                    </div>
                    <div className="bg-white rounded-lg p-3">
                      <strong className="text-gray-900">Booking Flow</strong>
                      <p className="text-gray-600 text-xs mt-1">Form, payment, confirmation</p>
                    </div>
                    <div className="bg-white rounded-lg p-3">
                      <strong className="text-gray-900">My Bookings</strong>
                      <p className="text-gray-600 text-xs mt-1">Manage reservations</p>
                    </div>
                    <div className="bg-white rounded-lg p-3">
                      <strong className="text-gray-900">Mobile Responsive</strong>
                      <p className="text-gray-600 text-xs mt-1">Optimized for all devices</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </TabsContent>

          {/* Phase 5: Test */}
          <TabsContent value="test" className="space-y-6">
            <div className="bg-white rounded-xl border p-6">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
                  <TestTube className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-gray-900">Phase 5: Usability Testing</h2>
                  <p className="text-gray-600">Testing and validation</p>
                </div>
              </div>

              <div className="space-y-6">
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-4">Testing Plan</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="border rounded-lg p-5">
                      <h4 className="font-bold text-gray-900 mb-3">Test Scenarios</h4>
                      <ol className="space-y-2 text-sm text-gray-700 list-decimal list-inside">
                        <li>Find and book a beginner pottery workshop for next weekend</li>
                        <li>Discover all cooking classes and filter by intermediate level</li>
                        <li>Complete the entire booking process for a specific workshop</li>
                        <li>Review booking confirmation and download receipt</li>
                      </ol>
                    </div>
                    <div className="border rounded-lg p-5">
                      <h4 className="font-bold text-gray-900 mb-3">Success Metrics</h4>
                      <ul className="space-y-2 text-sm text-gray-700">
                        <li>
                          <strong>Task Completion:</strong> 90%+ success rate
                        </li>
                        <li>
                          <strong>Time on Task:</strong> &lt;2 min to book
                        </li>
                        <li>
                          <strong>Error Rate:</strong> &lt;5% errors
                        </li>
                        <li>
                          <strong>Satisfaction:</strong> 4.5+ out of 5
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-4">Testing Results</h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                    <div className="bg-green-50 border border-green-200 rounded-lg p-5 text-center">
                      <div className="text-3xl font-bold text-green-600 mb-2">95%</div>
                      <div className="text-sm text-gray-700">Task Completion Rate</div>
                    </div>
                    <div className="bg-green-50 border border-green-200 rounded-lg p-5 text-center">
                      <div className="text-3xl font-bold text-green-600 mb-2">1:45</div>
                      <div className="text-sm text-gray-700">Avg. Time to Book</div>
                    </div>
                    <div className="bg-green-50 border border-green-200 rounded-lg p-5 text-center">
                      <div className="text-3xl font-bold text-green-600 mb-2">4.7/5</div>
                      <div className="text-sm text-gray-700">User Satisfaction</div>
                    </div>
                  </div>

                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-5">
                    <h4 className="font-bold text-blue-900 mb-3">Key Insights:</h4>
                    <ul className="space-y-2 text-sm text-gray-700">
                      <li className="flex items-start gap-2">
                        <span className="text-blue-600">✓</span>
                        <span>
                          <strong>Discovery:</strong> Users loved the category cards and filtering
                          system - "Very intuitive to find what I want"
                        </span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-blue-600">✓</span>
                        <span>
                          <strong>Trust Building:</strong> Instructor photos, ratings, and "spots
                          remaining" significantly increased booking confidence
                        </span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-blue-600">✓</span>
                        <span>
                          <strong>Booking Flow:</strong> Single-page form with sticky summary
                          reduced confusion - "I always knew what I was paying for"
                        </span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-orange-600">!</span>
                        <span>
                          <strong>Improvement Needed:</strong> Some users wanted calendar view for
                          browsing dates (future iteration)
                        </span>
                      </li>
                    </ul>
                  </div>
                </div>

                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-4">Next Steps</h3>
                  <div className="space-y-3">
                    <div className="flex items-start gap-3 p-4 border rounded-lg">
                      <div className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center shrink-0 text-purple-600 font-bold">
                        1
                      </div>
                      <div>
                        <strong className="text-gray-900">Add Calendar View</strong>
                        <p className="text-sm text-gray-600 mt-1">
                          Allow users to browse workshops by date for better planning
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3 p-4 border rounded-lg">
                      <div className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center shrink-0 text-purple-600 font-bold">
                        2
                      </div>
                      <div>
                        <strong className="text-gray-900">Instructor Profiles</strong>
                        <p className="text-sm text-gray-600 mt-1">
                          Dedicated pages showing all workshops by instructor and their background
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3 p-4 border rounded-lg">
                      <div className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center shrink-0 text-purple-600 font-bold">
                        3
                      </div>
                      <div>
                        <strong className="text-gray-900">Wishlist & Recommendations</strong>
                        <p className="text-sm text-gray-600 mt-1">
                          Save workshops and get personalized suggestions based on interests
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
