"use client";

import { useRouter } from "next/navigation";

export default function RecyclePage() {
  const router = useRouter();

  const partners = [
    {
      name: "Green Fibers Co.",
      materials: "Cotton, denim, natural fibers",
      method: "Fiber recovery and textile regeneration",
      location: "123 Industrial Way, Recycling District"
    },
    {
      name: "EcoTextile Solutions",
      materials: "Synthetics, polyester, nylon blends",
      method: "Chemical recycling and plastic recovery",
      location: "456 Sustainability Blvd, Green Zone"
    },
    {
      name: "Circular Threads",
      materials: "Mixed fabrics, cotton blends, all textiles",
      method: "Mechanical shredding and insulation production",
      location: "789 Eco Park Avenue, Circular Economy Hub"
    },
    {
      name: "Renewed Materials Inc.",
      materials: "Denim, heavy cotton, workwear",
      method: "Downcycling and industrial insulation",
      location: "321 Fabric Street, Materials Recovery Center"
    },
    {
      name: "Sustainable Fibers Collective",
      materials: "Natural fibers, cotton, linen, wool",
      method: "Fiber-to-fiber recycling and reuse",
      location: "555 Conservation Lane, Sustainable District"
    }
  ];

  function handleRecycle(partnerName: string) {
    router.push("/recycle/pickup");
  }

  return (
    <div className="min-h-screen px-4 py-12 bg-[#F7F5F2]">
      <div className="max-w-5xl mx-auto">
        <h1 
          style={{ fontFamily: "var(--font-fraunces)", color: "#2F6B4F" }}
          className="text-4xl font-bold mb-12 text-center"
        >
          Recycling Partners
        </h1>
        
        <div className="space-y-6">
          {partners.map((partner, index) => (
            <div 
              key={index} 
              className="bg-white border-2 border-gray-300 rounded-none p-6"
            >
              <h2 className="font-geist text-2xl font-semibold text-reltext mb-4">
                {partner.name}
              </h2>
              
              <div className="space-y-3 mb-6">
                <div>
                  <h3 className="font-geist text-sm font-semibold text-reltext mb-1">
                    Materials they recycle:
                  </h3>
                  <p className="font-geist text-sm text-gray-600">
                    {partner.materials}
                  </p>
                </div>
                
                <div>
                  <h3 className="font-geist text-sm font-semibold text-reltext mb-1">
                    Recycling method:
                  </h3>
                  <p className="font-geist text-sm text-gray-600">
                    {partner.method}
                  </p>
                </div>

                <div>
                  <h3 className="font-geist text-sm font-semibold text-reltext mb-1">
                    Location:
                  </h3>
                  <p className="font-geist text-sm text-gray-600">
                    {partner.location}
                  </p>
                </div>
              </div>
              
              <button
                type="button"
                onClick={() => handleRecycle(partner.name)}
                className="w-full md:w-auto px-8 py-3 font-geist text-base font-medium text-white bg-[#2F6B4F] rounded-none hover:bg-opacity-90 focus:outline-none focus:ring-2 focus:ring-relgreen focus:ring-offset-2 transition-colors cursor-pointer"
              >
                Recycle with this partner
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
