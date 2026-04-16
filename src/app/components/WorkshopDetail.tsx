import { useParams, Link, useNavigate } from "react-router";
import { ArrowLeft, Star, MapPin, Clock, Calendar, Users, Award, Package } from "lucide-react";
import { Button } from "./ui/button";
import { workshops } from "../data/workshops";

export function WorkshopDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const workshop = workshops.find((w) => w.id === id);

  if (!workshop) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Workshop not found</h2>
          <Link to="/discover">
            <Button>Back to Discovery</Button>
          </Link>
        </div>
      </div>
    );
  }

  const availableSpots = workshop.maxParticipants - workshop.currentParticipants;
  const spotsPercentage = (workshop.currentParticipants / workshop.maxParticipants) * 100;

  return (
    <div className="min-h-screen bg-gray-50 pb-20 md:pb-8">
      {/* Header */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>Back</span>
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Image */}
            <div className="aspect-video rounded-2xl overflow-hidden">
              <img
                src={workshop.image}
                alt={workshop.title}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Title and Category */}
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-3">
                <span className="text-sm font-medium text-purple-600 bg-purple-50 px-3 py-1 rounded-full">
                  {workshop.category}
                </span>
                <span className="text-sm font-medium text-gray-600 bg-gray-100 px-3 py-1 rounded-full">
                  {workshop.level}
                </span>
              </div>
              <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                {workshop.title}
              </h1>
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-1">
                  <Star className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                  <span className="font-bold">{workshop.rating}</span>
                  <span className="text-gray-600">({workshop.reviews} reviews)</span>
                </div>
                <div className="flex items-center gap-2">
                  <img
                    src={workshop.instructorAvatar}
                    alt={workshop.instructor}
                    className="w-8 h-8 rounded-full"
                  />
                  <span className="font-medium text-gray-900">{workshop.instructor}</span>
                </div>
              </div>
            </div>

            {/* Description */}
            <div className="bg-white rounded-xl p-6 border">
              <h2 className="text-xl font-bold text-gray-900 mb-3">About This Workshop</h2>
              <p className="text-gray-700 leading-relaxed">{workshop.description}</p>
            </div>

            {/* Skills You'll Learn */}
            <div className="bg-white rounded-xl p-6 border">
              <div className="flex items-center gap-2 mb-4">
                <Award className="w-5 h-5 text-purple-600" />
                <h2 className="text-xl font-bold text-gray-900">Skills You'll Learn</h2>
              </div>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {workshop.skills.map((skill, index) => (
                  <li key={index} className="flex items-start gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-purple-600 mt-2" />
                    <span className="text-gray-700">{skill}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Materials Provided */}
            <div className="bg-white rounded-xl p-6 border">
              <div className="flex items-center gap-2 mb-4">
                <Package className="w-5 h-5 text-purple-600" />
                <h2 className="text-xl font-bold text-gray-900">What's Included</h2>
              </div>
              <ul className="space-y-2">
                {workshop.materials.map((material, index) => (
                  <li key={index} className="flex items-start gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-purple-600 mt-2" />
                    <span className="text-gray-700">{material}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Sidebar - Booking Card */}
          <div className="lg:col-span-1">
            <div className="sticky top-20">
              <div className="bg-white rounded-xl border p-6 shadow-sm">
                <div className="text-center mb-6">
                  <div className="text-4xl font-bold text-gray-900 mb-1">
                    ${workshop.price}
                  </div>
                  <div className="text-gray-600">per person</div>
                </div>

                <div className="space-y-4 mb-6">
                  <div className="flex items-start gap-3">
                    <Calendar className="w-5 h-5 text-gray-400 mt-0.5" />
                    <div>
                      <div className="font-medium text-gray-900">
                        {new Date(workshop.date).toLocaleDateString("en-US", {
                          weekday: "long",
                          year: "numeric",
                          month: "long",
                          day: "numeric",
                        })}
                      </div>
                      <div className="text-sm text-gray-600">{workshop.time}</div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Clock className="w-5 h-5 text-gray-400 mt-0.5" />
                    <div>
                      <div className="font-medium text-gray-900">{workshop.duration}</div>
                      <div className="text-sm text-gray-600">Duration</div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-gray-400 mt-0.5" />
                    <div>
                      <div className="font-medium text-gray-900">{workshop.location}</div>
                      <div className="text-sm text-gray-600">Location</div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Users className="w-5 h-5 text-gray-400 mt-0.5" />
                    <div className="flex-1">
                      <div className="font-medium text-gray-900 mb-2">
                        {availableSpots} spots left
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div
                          className={`h-2 rounded-full transition-all ${
                            spotsPercentage >= 80
                              ? "bg-red-500"
                              : spotsPercentage >= 50
                              ? "bg-orange-500"
                              : "bg-green-500"
                          }`}
                          style={{ width: `${spotsPercentage}%` }}
                        />
                      </div>
                      <div className="text-sm text-gray-600 mt-1">
                        {workshop.currentParticipants}/{workshop.maxParticipants} participants
                      </div>
                    </div>
                  </div>
                </div>

                <Link to={`/booking/${workshop.id}`}>
                  <Button
                    size="lg"
                    className="w-full"
                    disabled={availableSpots === 0}
                  >
                    {availableSpots === 0 ? "Fully Booked" : "Book Now"}
                  </Button>
                </Link>

                {availableSpots > 0 && availableSpots <= 3 && (
                  <div className="mt-4 p-3 bg-orange-50 border border-orange-200 rounded-lg">
                    <p className="text-sm text-orange-800 text-center">
                      ⚠️ Only {availableSpots} {availableSpots === 1 ? "spot" : "spots"} remaining!
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
