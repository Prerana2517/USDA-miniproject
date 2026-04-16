import { useLocation, Link } from "react-router";
import { CheckCircle, Calendar, MapPin, Clock, Download, Share2 } from "lucide-react";
import { Button } from "./ui/button";

export function BookingConfirmation() {
  const location = useLocation();
  const { workshop, bookingData } = location.state || {};

  if (!workshop || !bookingData) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">No booking found</h2>
          <Link to="/discover">
            <Button>Browse Workshops</Button>
          </Link>
        </div>
      </div>
    );
  }

  const bookingId = `WS-${Date.now().toString().slice(-8)}`;

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-orange-50 pb-20 md:pb-8">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Success Icon */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-green-100 rounded-full mb-4">
            <CheckCircle className="w-12 h-12 text-green-600" />
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
            Booking Confirmed! 🎉
          </h1>
          <p className="text-lg text-gray-600">
            You're all set for an amazing learning experience
          </p>
        </div>

        {/* Booking Details Card */}
        <div className="bg-white rounded-2xl border shadow-lg overflow-hidden mb-6">
          {/* Header */}
          <div className="bg-gradient-to-r from-purple-600 to-pink-600 text-white p-6">
            <div className="flex justify-between items-start mb-4">
              <div>
                <p className="text-white/80 text-sm mb-1">Booking ID</p>
                <p className="font-mono font-bold text-lg">{bookingId}</p>
              </div>
              <div className="bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full text-sm font-medium">
                Confirmed
              </div>
            </div>
          </div>

          {/* Workshop Info */}
          <div className="p-6 border-b">
            <div className="flex gap-4">
              <img
                src={workshop.image}
                alt={workshop.title}
                className="w-24 h-24 rounded-lg object-cover"
              />
              <div className="flex-1">
                <h2 className="font-bold text-xl text-gray-900 mb-1">{workshop.title}</h2>
                <p className="text-gray-600 mb-2">with {workshop.instructor}</p>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-medium text-purple-600 bg-purple-50 px-2 py-1 rounded">
                    {workshop.category}
                  </span>
                  <span className="text-xs font-medium text-gray-600 bg-gray-100 px-2 py-1 rounded">
                    {workshop.level}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Details */}
          <div className="p-6 space-y-4">
            <div className="flex items-start gap-3">
              <Calendar className="w-5 h-5 text-gray-400 mt-0.5" />
              <div>
                <p className="font-medium text-gray-900">
                  {new Date(workshop.date).toLocaleDateString("en-US", {
                    weekday: "long",
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })}
                </p>
                <p className="text-sm text-gray-600">Mark your calendar!</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Clock className="w-5 h-5 text-gray-400 mt-0.5" />
              <div>
                <p className="font-medium text-gray-900">{workshop.time}</p>
                <p className="text-sm text-gray-600">{workshop.duration} duration</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-gray-400 mt-0.5" />
              <div>
                <p className="font-medium text-gray-900">{workshop.location}</p>
                <p className="text-sm text-gray-600">Get directions</p>
              </div>
            </div>
          </div>

          {/* Participant Info */}
          <div className="p-6 bg-gray-50 border-t">
            <h3 className="font-bold text-gray-900 mb-3">Participant Information</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
              <div>
                <p className="text-gray-600">Name</p>
                <p className="font-medium text-gray-900">
                  {bookingData.firstName} {bookingData.lastName}
                </p>
              </div>
              <div>
                <p className="text-gray-600">Email</p>
                <p className="font-medium text-gray-900">{bookingData.email}</p>
              </div>
              <div>
                <p className="text-gray-600">Phone</p>
                <p className="font-medium text-gray-900">{bookingData.phone}</p>
              </div>
              <div>
                <p className="text-gray-600">Amount Paid</p>
                <p className="font-bold text-purple-600">${workshop.price + 5}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
          <Button variant="outline" className="w-full">
            <Download className="w-4 h-4 mr-2" />
            Download Receipt
          </Button>
          <Button variant="outline" className="w-full">
            <Share2 className="w-4 h-4 mr-2" />
            Share
          </Button>
        </div>

        {/* Next Steps */}
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-6 mb-6">
          <h3 className="font-bold text-gray-900 mb-3">What's Next?</h3>
          <ul className="space-y-2 text-sm text-gray-700">
            <li className="flex items-start gap-2">
              <span className="text-blue-600">✓</span>
              <span>
                A confirmation email has been sent to <strong>{bookingData.email}</strong>
              </span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-blue-600">✓</span>
              <span>You'll receive a reminder 24 hours before the workshop starts</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-blue-600">✓</span>
              <span>Please arrive 10 minutes early to check in and get settled</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-blue-600">✓</span>
              <span>All materials and equipment will be provided as listed</span>
            </li>
          </ul>
        </div>

        {/* Call to Actions */}
        <div className="flex flex-col sm:flex-row gap-4">
          <Link to="/my-bookings" className="flex-1">
            <Button className="w-full">View My Bookings</Button>
          </Link>
          <Link to="/discover" className="flex-1">
            <Button variant="outline" className="w-full">
              Discover More Workshops
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
