"use client";

export default function ThriftPage() {
  const items = [
    {
      id: 1,
      type: "Vintage Denim Jacket",
      size: "Medium",
      condition: "Excellent",
      price: 35
    },
    {
      id: 2,
      type: "Cotton T-Shirt",
      size: "Large",
      condition: "Good",
      price: 12
    },
    {
      id: 3,
      type: "Wool Sweater",
      size: "Small",
      condition: "Like New",
      price: 28
    },
    {
      id: 4,
      type: "Linen Pants",
      size: "Medium",
      condition: "Good",
      price: 22
    },
    {
      id: 5,
      type: "Leather Boots",
      size: "8",
      condition: "Excellent",
      price: 45
    },
    {
      id: 6,
      type: "Silk Blouse",
      size: "Small",
      condition: "Like New",
      price: 18
    },
    {
      id: 7,
      type: "Knit Cardigan",
      size: "Large",
      condition: "Good",
      price: 20
    },
    {
      id: 8,
      type: "Canvas Tote Bag",
      size: "One Size",
      condition: "Excellent",
      price: 15
    }
  ];

  return (
    <div className="min-h-screen px-4 py-12 bg-[#F7F5F2]">
      <div className="max-w-6xl mx-auto">
        <h1 
          style={{ fontFamily: "var(--font-fraunces)", color: "#2F6B4F" }}
          className="text-4xl font-bold mb-12 text-center"
        >
          Thrift Marketplace
        </h1>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {items.map((item) => (
            <div
              key={item.id}
              className="bg-white border-2 border-gray-300 rounded-none overflow-hidden hover:border-[#2F6B4F] transition-colors"
            >
              {/* Image Placeholder */}
              <div className="w-full h-64 bg-[#E8E8E8] flex items-center justify-center">
                <svg
                  className="w-24 h-24 text-gray-400"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                  />
                </svg>
              </div>

              {/* Content */}
              <div className="p-4 space-y-3">
                <div>
                  <h3 className="font-geist text-base font-semibold text-reltext mb-1">
                    {item.type}
                  </h3>
                  <p className="font-geist text-xs text-gray-600">
                    Size: {item.size} • Condition: {item.condition}
                  </p>
                </div>

                <div className="flex items-center justify-between">
                  <span className="font-geist text-lg font-semibold text-[#2F6B4F]">
                    ${item.price}
                  </span>
                  <button
                    type="button"
                    className="px-4 py-2 font-geist text-sm font-medium text-[#2F6B4F] border-2 border-[#2F6B4F] rounded-none hover:bg-[#2F6B4F] hover:text-white transition-colors cursor-pointer"
                  >
                    View Item
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
