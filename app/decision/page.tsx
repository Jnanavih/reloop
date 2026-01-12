"use client";

import { useRouter } from "next/navigation";

export default function DecisionPage() {
  const router = useRouter();

  const decisions = [
    {
      title: "Donate to NGO",
      description: "Give your clothing to charitable organizations that support communities in need",
      benefit: "Reduces waste and supports social impact",
      route: "/ngo"
    },
    {
      title: "Recycle clothing",
      description: "Transform worn-out items into new materials through eco-friendly recycling processes",
      benefit: "Prevents textile waste from reaching landfills",
      route: "/recycle"
    },
    {
      title: "Thrift / Resell",
      description: "Sell your items to extend their life cycle and give others access to affordable fashion",
      benefit: "Extends garment lifespan and promotes circular economy",
      route: "/thrift"
    },
    {
      title: "Repair / Reuse",
      description: "Fix damaged items or find creative ways to repurpose clothing in your wardrobe",
      benefit: "Minimizes resource consumption and waste generation",
      route: "/repair"
    }
  ];

  function handleCardClick(route: string) {
    router.push(route);
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-12 bg-[#F7F5F2]">
      <div className="w-full max-w-6xl mx-auto">
        <h1 
          style={{ fontFamily: "var(--font-fraunces)", color: "#2F6B4F" }}
          className="text-4xl font-bold mb-12 text-center"
        >
          Choose what to do with your clothing
        </h1>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {decisions.map((decision, index) => (
            <div
              key={index}
              onClick={() => handleCardClick(decision.route)}
              className="bg-white border-2 border-gray-300 rounded-none p-6 hover:border-[#2F6B4F] transition-colors cursor-pointer"
            >
              <h2 className="font-geist text-xl font-semibold text-reltext mb-3">
                {decision.title}
              </h2>
              <p className="font-geist text-sm text-gray-600 mb-4">
                {decision.description}
              </p>
              <p className="font-geist text-xs text-[#A7C4B5]">
                {decision.benefit}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
