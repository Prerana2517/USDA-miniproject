import { Link } from "react-router";
import { ArrowRight, Palette, Code, ChefHat, Users, Star, TrendingUp, Search, Calendar } from "lucide-react";
import { Button } from "./ui/button";
import { workshops } from "../data/workshops";

export function Home() {
  const featuredWorkshops = workshops.slice(0, 3);

  return (
    <div className="pb-20 md:pb-8">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-purple-600 via-pink-600 to-orange-500 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Learn New Skills from Local Experts
            </h1>
            <p className="text-lg md:text-xl mb-8 text-white/90">
              Discover hands-on workshops in pottery, coding, cooking, and more. 
              Connect with passionate instructors and fellow hobbyists in your area.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/discover">
                <Button size="lg" variant="secondary" className="w-full sm:w-auto">
                  Explore Workshops
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
              <Link to="/ux-process">
                <Button size="lg" variant="outline" className="w-full sm:w-auto bg-white/10 border-white/30 text-white hover:bg-white/20">
                  View UX Process
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-purple-600 mb-2">50+</div>
              <div className="text-sm text-gray-600">Active Workshops</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-pink-600 mb-2">1,200+</div>
              <div className="text-sm text-gray-600">Happy Students</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-orange-600 mb-2">30+</div>
              <div className="text-sm text-gray-600">Expert Instructors</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-purple-600 mb-2">4.8★</div>
              <div className="text-sm text-gray-600">Average Rating</div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
            Popular Categories
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Link to="/discover?category=Pottery" className="group">
              <div className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-lg transition-shadow">
                <div className="w-14 h-14 bg-purple-100 rounded-xl flex items-center justify-center mb-4 group-hover:bg-purple-200 transition-colors">
                  <Palette className="w-7 h-7 text-purple-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Pottery</h3>
                <p className="text-gray-600 mb-4">
                  Hand-building, wheel throwing, and glazing techniques
                </p>
                <span className="text-purple-600 font-medium group-hover:underline">
                  Browse workshops →
                </span>
              </div>
            </Link>

            <Link to="/discover?category=Coding" className="group">
              <div className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-lg transition-shadow">
                <div className="w-14 h-14 bg-pink-100 rounded-xl flex items-center justify-center mb-4 group-hover:bg-pink-200 transition-colors">
                  <Code className="w-7 h-7 text-pink-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Coding</h3>
                <p className="text-gray-600 mb-4">
                  JavaScript, Python, React, and web development
                </p>
                <span className="text-pink-600 font-medium group-hover:underline">
                  Browse workshops →
                </span>
              </div>
            </Link>

            <Link to="/discover?category=Cooking" className="group">
              <div className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-lg transition-shadow">
                <div className="w-14 h-14 bg-orange-100 rounded-xl flex items-center justify-center mb-4 group-hover:bg-orange-200 transition-colors">
                  <ChefHat className="w-7 h-7 text-orange-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Cooking</h3>
                <p className="text-gray-600 mb-4">
                  Italian, French, Asian cuisine and baking classes
                </p>
                <span className="text-orange-600 font-medium group-hover:underline">
                  Browse workshops →
                </span>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Workshops */}
      <section className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl font-bold text-gray-900">Featured Workshops</h2>
            <Link to="/discover">
              <Button variant="outline">View All</Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {featuredWorkshops.map((workshop) => (
              <Link 
                key={workshop.id} 
                to={`/workshop/${workshop.id}`}
                className="group"
              >
                <div className="bg-white rounded-xl border overflow-hidden hover:shadow-lg transition-shadow">
                  <div className="aspect-[4/3] overflow-hidden">
                    <img 
                      src={workshop.image} 
                      alt={workshop.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="p-5">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-xs font-medium text-purple-600 bg-purple-50 px-2 py-1 rounded">
                        {workshop.category}
                      </span>
                      <span className="text-xs text-gray-500">{workshop.level}</span>
                    </div>
                    <h3 className="font-bold text-gray-900 mb-2 line-clamp-2">
                      {workshop.title}
                    </h3>
                    <div className="flex items-center gap-2 mb-3">
                      <img 
                        src={workshop.instructorAvatar} 
                        alt={workshop.instructor}
                        className="w-6 h-6 rounded-full"
                      />
                      <span className="text-sm text-gray-600">{workshop.instructor}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-1">
                        <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                        <span className="font-medium text-sm">{workshop.rating}</span>
                        <span className="text-sm text-gray-500">({workshop.reviews})</span>
                      </div>
                      <span className="font-bold text-lg text-gray-900">
                        ${workshop.price}
                      </span>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">
            How It Works
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Search className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">1. Discover</h3>
              <p className="text-gray-600">
                Browse workshops by category, location, or skill level. Read reviews and check instructor profiles.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-pink-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Calendar className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">2. Book</h3>
              <p className="text-gray-600">
                Select your preferred date and time. Secure your spot with easy online booking and payment.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-orange-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <TrendingUp className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">3. Learn</h3>
              <p className="text-gray-600">
                Attend your workshop, learn new skills, and connect with like-minded hobbyists in your community.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-purple-600 to-pink-600 text-white py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Users className="w-16 h-16 mx-auto mb-6 opacity-90" />
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to Start Learning?
          </h2>
          <p className="text-lg mb-8 text-white/90">
            Join our community of passionate learners and discover your next hobby today.
          </p>
          <Link to="/discover">
            <Button size="lg" variant="secondary">
              Explore All Workshops
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}