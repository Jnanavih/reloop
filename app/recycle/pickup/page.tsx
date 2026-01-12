"use client";

import { useState } from "react";

export default function RecyclePickupPage() {
  const [pickupDate, setPickupDate] = useState("");
  const [timeSlot, setTimeSlot] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setIsSubmitted(true);
  }

  if (isSubmitted) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4 py-12 bg-[#F7F5F2]">
        <div className="w-full max-w-md">
          <div className="bg-white border-2 border-gray-300 rounded-none p-12 text-center">
            <h1 
              style={{ fontFamily: "var(--font-fraunces)", color: "#2F6B4F" }}
              className="text-3xl font-bold mb-6"
            >
              Recycling pickup scheduled successfully
            </h1>
            <p className="font-geist text-sm text-gray-600">
              Your clothes will be collected and responsibly recycled on the scheduled date.
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-12 bg-[#F7F5F2]">
      <div className="w-full max-w-md">
        <div className="bg-white border-2 border-gray-300 rounded-none p-12">
          <h1 
            style={{ fontFamily: "var(--font-fraunces)", color: "#2F6B4F" }}
            className="text-3xl font-bold mb-4 text-center"
          >
            Schedule Recycling Pickup
          </h1>

          <p className="font-geist text-sm text-gray-600 mb-8 text-center">
            Your clothes will be collected and responsibly recycled.
          </p>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label 
                htmlFor="pickupDate" 
                className="block font-geist text-sm font-medium text-reltext mb-2"
              >
                Pickup Date
              </label>
              <input
                type="date"
                id="pickupDate"
                name="pickupDate"
                value={pickupDate}
                onChange={(e) => setPickupDate(e.target.value)}
                required
                min={new Date().toISOString().split('T')[0]}
                className="w-full px-4 py-3 font-geist text-base text-reltext bg-white border-2 border-gray-300 rounded-none focus:outline-none focus:border-[#2F6B4F] focus:ring-1 focus:ring-[#2F6B4F]"
              />
            </div>

            <div>
              <label 
                htmlFor="timeSlot" 
                className="block font-geist text-sm font-medium text-reltext mb-2"
              >
                Time Slot
              </label>
              <select
                id="timeSlot"
                name="timeSlot"
                value={timeSlot}
                onChange={(e) => setTimeSlot(e.target.value)}
                required
                className="w-full px-4 py-3 font-geist text-base text-reltext bg-white border-2 border-gray-300 rounded-none focus:outline-none focus:border-[#2F6B4F] focus:ring-1 focus:ring-[#2F6B4F]"
              >
                <option value="">Select a time slot</option>
                <option value="morning">Morning</option>
                <option value="afternoon">Afternoon</option>
                <option value="evening">Evening</option>
              </select>
            </div>

            <button
              type="submit"
              className="w-full py-3 font-geist text-base font-medium text-white bg-[#2F6B4F] rounded-none hover:bg-opacity-90 focus:outline-none focus:ring-2 focus:ring-relgreen focus:ring-offset-2 transition-colors cursor-pointer"
            >
              Confirm Pickup
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
