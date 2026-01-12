
"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export default function SignUpPage() {
  const router = useRouter();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
  });

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    console.log("User signed up:", formData);
    router.push("/scan");
  }

  return (
    <div className="min-h-screen relative overflow-hidden">

      {/* Background collage */}
      <div
        className="absolute inset-0 bg-center bg-cover opacity-20"
        style={{ backgroundImage: "url('/collage-bg.jpeg')" }}
      />

      {/* Foreground */}
      <div className="relative z-10 flex items-center justify-center px-4 py-12">
        <div className="w-full max-w-md bg-white/85 backdrop-blur-md p-10 shadow-[0_20px_60px_rgba(0,0,0,0.08)]">

          {/* Heading */}
          <div className="relative mb-10 text-center">
            <span className="absolute inset-x-0 -top-3 mx-auto h-[2px] w-24 bg-[var(--rel-gold)]"></span>
            <h1
              style={{ fontFamily: "var(--font-fraunces)" }}
              className="text-4xl font-bold text-[#2F6B4F]"
            >
              Join ReLoop
            </h1>
          </div>

          {/* Form */}
          <form className="space-y-6" onSubmit={handleSubmit}>

            {/* Full Name */}
            <div className="relative">
              <span className="absolute left-0 top-1/2 -translate-y-1/2 text-[#C6A75E] text-sm">
                👤
              </span>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Full Name"
                className="w-full pl-6 px-4 py-3 bg-transparent border-b border-gray-300 focus:outline-none focus:border-[#C6A75E] transition-colors duration-300"
              />
            </div>

            {/* Email */}
            <div className="relative">
              <span className="absolute left-0 top-1/2 -translate-y-1/2 text-[#C6A75E] text-sm">
                ✉️
              </span>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Email"
                className="w-full pl-6 px-4 py-3 bg-transparent border-b border-gray-300 focus:outline-none focus:border-[#C6A75E] transition-colors duration-300"
              />
            </div>

            {/* Phone */}
            <div className="relative">
              <span className="absolute left-0 top-1/2 -translate-y-1/2 text-[#C6A75E] text-sm">
                📞
              </span>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="Phone Number"
                className="w-full pl-6 px-4 py-3 bg-transparent border-b border-gray-300 focus:outline-none focus:border-[#C6A75E] transition-colors duration-300"
              />
            </div>

            {/* Address */}
            <div className="relative">
              <span className="absolute left-0 top-1/2 -translate-y-1/2 text-[#C6A75E] text-sm">
                📍
              </span>
              <input
                type="text"
                name="address"
                value={formData.address}
                onChange={handleChange}
                placeholder="Address"
                className="w-full pl-6 px-4 py-3 bg-transparent border-b border-gray-300 focus:outline-none focus:border-[#C6A75E] transition-colors duration-300"
              />
            </div>

            {/* Button */}
            <button
              type="submit"
              className="w-full py-3 text-white bg-[#2F6B4F] tracking-wide"
            >
              Sign Up
            </button>

          </form>
        </div>
      </div>
    </div>
  );
}
