"use client";

import { useRouter } from "next/navigation";

export default function NGOPage() {
  const router = useRouter();

  const ngos = [
    {
      name: "Community Clothing Drive",
      description: "Distribute quality clothing to homeless shelters and families in need across the metropolitan area",
      whoTheyServe: "Homeless individuals, low-income families, refugees",
      location: "123 Main Street, Downtown District",
      contact: "contact@communityclothing.org | (555) 123-4567"
    },
    {
      name: "Hope Threads Foundation",
      description: "Provide professional attire for job seekers and interview preparation to help individuals re-enter the workforce",
      whoTheyServe: "Unemployed adults, career transitioners, recent graduates",
      location: "456 Business Park Blvd, Commerce Center",
      contact: "info@hopethreads.org | (555) 234-5678"
    },
    {
      name: "Children's Wardrobe Initiative",
      description: "Supply school uniforms and everyday clothing for children from disadvantaged backgrounds",
      whoTheyServe: "Children ages 5-18, single-parent families, foster care programs",
      location: "789 Education Avenue, School District",
      contact: "donate@childrenwardrobe.org | (555) 345-6789"
    },
    {
      name: "Elder Care Comfort",
      description: "Deliver warm clothing and blankets to elderly residents in assisted living facilities and homebound seniors",
      whoTheyServe: "Senior citizens, assisted living residents, homebound elderly",
      location: "321 Care Circle, Senior Living Complex",
      contact: "help@eldercarecomfort.org | (555) 456-7890"
    },
    {
      name: "Disaster Relief Clothesline",
      description: "Provide emergency clothing assistance to families affected by natural disasters and emergencies",
      whoTheyServe: "Disaster victims, emergency evacuees, crisis-affected communities",
      location: "555 Relief Way, Emergency Services Hub",
      contact: "support@reliefclothesline.org | (555) 567-8901"
    }
  ];

  function handleDonate(ngoName: string) {
    router.push("/ngo/pickup");
  }

  return (
    <div className="min-h-screen px-4 py-12 bg-[#F7F5F2]">
      <div className="max-w-5xl mx-auto">
        <h1 
          style={{ fontFamily: "var(--font-fraunces)", color: "#2F6B4F" }}
          className="text-4xl font-bold mb-12 text-center"
        >
          Nearby NGOs you can donate to
        </h1>
        
        <div className="space-y-6">
          {ngos.map((ngo, index) => (
            <div 
              key={index} 
              className="bg-white border-2 border-gray-300 rounded-none p-6"
            >
              <h2 className="font-geist text-2xl font-semibold text-reltext mb-4">
                {ngo.name}
              </h2>
              
              <div className="space-y-3 mb-6">
                <div>
                  <h3 className="font-geist text-sm font-semibold text-reltext mb-1">
                    What they do:
                  </h3>
                  <p className="font-geist text-sm text-gray-600">
                    {ngo.description}
                  </p>
                </div>
                
                <div>
                  <h3 className="font-geist text-sm font-semibold text-reltext mb-1">
                    Who they serve:
                  </h3>
                  <p className="font-geist text-sm text-gray-600">
                    {ngo.whoTheyServe}
                  </p>
                </div>

                <div>
                  <h3 className="font-geist text-sm font-semibold text-reltext mb-1">
                    Location:
                  </h3>
                  <p className="font-geist text-sm text-gray-600">
                    {ngo.location}
                  </p>
                </div>
                
                <div>
                  <h3 className="font-geist text-sm font-semibold text-reltext mb-1">
                    Contact:
                  </h3>
                  <p className="font-geist text-sm text-gray-600">
                    {ngo.contact}
                  </p>
                </div>
              </div>
              
              <button
                type="button"
                onClick={() => handleDonate(ngo.name)}
                className="w-full md:w-auto px-8 py-3 font-geist text-base font-medium text-white bg-[#2F6B4F] rounded-none hover:bg-opacity-90 focus:outline-none focus:ring-2 focus:ring-relgreen focus:ring-offset-2 transition-colors cursor-pointer"
              >
                Donate to this NGO
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
