"use client";

export default function ServiceCard({ 
  id, 
  title, 
  price, 
  originalPrice, 
  description, 
  features, 
  duration, 
  icon 
}) {
  const discount = originalPrice ? Math.round(((originalPrice - price) / originalPrice) * 100) : 0;

  return (
    <div className="border rounded-xl shadow-lg hover:shadow-xl p-6 text-center bg-white relative">
      {/* Discount Badge */}
      {discount > 0 && (
        <div className="absolute -top-3 -right-3 bg-red-500 text-white rounded-full w-12 h-12 flex items-center justify-center text-sm font-bold">
          {discount}% OFF
        </div>
      )}
      
      {/* Icon */}
      <div className="text-4xl mb-4">{icon}</div>
      
      {/* Title */}
      <h3 className="text-xl font-semibold mb-2">{title}</h3>
      
      {/* Description */}
      <p className="text-gray-600 text-sm mb-4">{description}</p>
      
      {/* Duration */}
      <div className="bg-blue-50 text-blue-700 px-3 py-1 rounded-full text-sm font-medium mb-4 inline-block">
        ⏱️ {duration}
      </div>
      
      {/* Features */}
      <div className="mb-6">
        <h4 className="font-semibold text-gray-800 mb-3">What's Included:</h4>
        <ul className="text-sm text-gray-600 space-y-1">
          {features.map((feature, index) => (
            <li key={index} className="flex items-center">
              <span className="text-green-500 mr-2">✓</span>
              {feature}
            </li>
          ))}
        </ul>
      </div>
      
      {/* Pricing */}
      <div className="mb-6">
        {originalPrice && (
          <div className="text-sm text-gray-500 line-through mb-1">₹{originalPrice}</div>
        )}
        <div className="text-2xl font-bold text-green-600">₹{price}</div>
        {originalPrice && (
          <div className="text-sm text-green-600 font-medium">Save ₹{originalPrice - price}</div>
        )}
      </div>
      
      {/* Action Buttons */}
      <div className="space-y-2">
        <a
          href={`/booking?service=${encodeURIComponent(title)}`}
          className="w-full bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 block font-medium"
        >
          Book Now
        </a>
        <a
          href={`/contact?service=${encodeURIComponent(title)}`}
          className="w-full bg-gray-100 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-200 block font-medium"
        >
          Ask Questions
        </a>
      </div>
    </div>
  );
}
