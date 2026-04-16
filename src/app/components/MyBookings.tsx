import { Link } from "react-router";
import { Calendar, MapPin, Clock, User } from "lucide-react";
import { Button } from "./ui/button";

export function MyBookings() {
  // Mock booking data - in real app this would come from state/database
  const bookings = [
    {
      id: "WS-12345678",
      workshopId: "1",
      title: "Introduction to Pottery: Hand-Building Basics",
      instructor: "Sarah Chen",
      instructorAvatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop",
      date: "2026-04-05",
      time: "2:00 PM - 5:00 PM",
      location: "Clay Studio, Downtown Arts District",
      image: "https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?w=400&h=300&fit=crop",
      status: "confirmed",
      category: "Pottery",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 pb-20 md:pb-8">
      {/* Header */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">My Bookings</h1>
          <p className="text-gray-600">Manage your upcoming workshops</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {bookings.length > 0 ? (
          <div className="space-y-6">
            {bookings.map((booking) => (
              <div key={booking.id} className="bg-white rounded-xl border overflow-hidden">
                <div className="flex flex-col md:flex-row">
                  {/* Image */}
                  <div className="md:w-64 aspect-video md:aspect-auto">
                    <img
                      src={booking.image}
                      alt={booking.title}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  {/* Content */}
                  <div className="flex-1 p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <div className="flex items-center gap-2 mb-2">
                          <span className="text-xs font-medium text-purple-600 bg-purple-50 px-2 py-1 rounded">
                            {booking.category}
                          </span>
                          <span className="text-xs font-medium text-green-600 bg-green-50 px-2 py-1 rounded">
                            ✓ Confirmed
                          </span>
                        </div>
                        <h3 className="text-xl font-bold text-gray-900 mb-2">
                          {booking.title}
                        </h3>
                        <div className="flex items-center gap-2">
                          <img
                            src={booking.instructorAvatar}
                            alt={booking.instructor}
                            className="w-6 h-6 rounded-full"
                          />
                          <span className="text-sm text-gray-600">{booking.instructor}</span>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-xs text-gray-500 mb-1">Booking ID</p>
                        <p className="font-mono text-sm font-medium text-gray-900">
                          {booking.id}
                        </p>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
                      <div className="flex items-start gap-2">
                        <Calendar className="w-4 h-4 text-gray-400 mt-0.5" />
                        <div>
                          <p className="text-sm font-medium text-gray-900">
                            {new Date(booking.date).toLocaleDateString("en-US", {
                              month: "short",
                              day: "numeric",
                              year: "numeric",
                            })}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-start gap-2">
                        <Clock className="w-4 h-4 text-gray-400 mt-0.5" />
                        <div>
                          <p className="text-sm font-medium text-gray-900">{booking.time}</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-2">
                        <MapPin className="w-4 h-4 text-gray-400 mt-0.5" />
                        <div>
                          <p className="text-sm font-medium text-gray-900">{booking.location}</p>
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-3">
                      <Link to={`/workshop/${booking.workshopId}`}>
                        <Button variant="outline" size="sm">
                          View Workshop
                        </Button>
                      </Link>
                      <Button variant="outline" size="sm">
                        Download Receipt
                      </Button>
                      <Button variant="outline" size="sm">
                        Get Directions
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-xl border p-12 text-center">
            <User className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-gray-900 mb-2">No bookings yet</h3>
            <p className="text-gray-600 mb-6">
              Discover amazing workshops and start your learning journey!
            </p>
            <Link to="/discover">
              <Button>Browse Workshops</Button>
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
