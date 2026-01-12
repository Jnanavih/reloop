"use client";

import { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";

type StepStatus = "pending" | "checking" | "completed";

const IMAGE_STEPS = [
  "Front view",
  "Back view",
  "Fabric close-up",
  "Label / tag"
];

export default function ScanPage() {
  const router = useRouter();
  
  const [currentStep, setCurrentStep] = useState(0);
  const [stepStatuses, setStepStatuses] = useState<StepStatus[]>([
    "pending",
    "pending",
    "pending",
    "pending"
  ]);
  const [uploadedImages, setUploadedImages] = useState<(File | null)[]>([
    null,
    null,
    null,
    null
  ]);
  const [previewUrls, setPreviewUrls] = useState<(string | null)[]>([
    null,
    null,
    null,
    null
  ]);
  const previewUrlsRef = useRef(previewUrls);

  // Update ref whenever previewUrls changes
  useEffect(() => {
    previewUrlsRef.current = previewUrls;
  }, [previewUrls]);

  // Clean up object URLs when component unmounts
  useEffect(() => {
    return () => {
      previewUrlsRef.current.forEach((url) => {
        if (url) {
          URL.revokeObjectURL(url);
        }
      });
    };
  }, []);

  function handleFileUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    // Only take the first file since we're doing one at a time
    const file = files[0];
    
    // Update the current step status to checking
    const newStatuses = [...stepStatuses];
    newStatuses[currentStep] = "checking";
    setStepStatuses(newStatuses);

    // Simulate AI quality check
    setTimeout(() => {
      const updatedStatuses = [...newStatuses];
      updatedStatuses[currentStep] = "completed";
      setStepStatuses(updatedStatuses);

      const updatedImages = [...uploadedImages];
      updatedImages[currentStep] = file;
      setUploadedImages(updatedImages);

      // Create preview URL for the uploaded image
      const previewUrl = URL.createObjectURL(file);
      const updatedPreviews = [...previewUrls];
      updatedPreviews[currentStep] = previewUrl;
      setPreviewUrls(updatedPreviews);

      // Move to next step if not the last one
      if (currentStep < IMAGE_STEPS.length - 1) {
        setCurrentStep(currentStep + 1);
      }
    }, 1800);

    // Reset input
    e.target.value = "";
  }

  const allStepsCompleted = stepStatuses.every(status => status === "completed");

  function handleContinue() {
    const areAllCompleted = stepStatuses.every(status => status === "completed");
    if (areAllCompleted) {
      router.push("/decision");
    }
  }
  const progressPercentage = allStepsCompleted 
    ? 100 
    : (currentStep / 4) * 100;
  const currentStepNumber = allStepsCompleted ? 4 : currentStep + 1;

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-12 bg-[#F7F5F2]">
      <div className="w-full max-w-2xl">
        <div className="bg-white border-2 border-dashed border-gray-300 rounded-none p-12 text-center">
          <h2 className="font-geist text-2xl font-medium text-reltext mb-2">
            Upload your clothing images
          </h2>

          <p className="font-geist text-sm text-gray-600 mb-8">
            Please upload clear photos from multiple angles
          </p>

          {/* Progress Indicator */}
          <div className="mb-8">
            <p className="font-geist text-sm text-gray-600 mb-2">
              Step {currentStepNumber} of 4
            </p>
            <div className="w-full h-1 bg-gray-200 rounded-none">
              <div
                className="h-full bg-[#A7C4B5] rounded-none transition-all duration-300"
                style={{ width: `${progressPercentage}%` }}
              />
            </div>
          </div>

          {/* Step List */}
          <div className="mb-8 space-y-3 text-left max-w-md mx-auto">
            {IMAGE_STEPS.map((step, index) => {
              const status = stepStatuses[index];
              const isCurrentStep = index === currentStep;
              const isCompleted = status === "completed";
              const isChecking = status === "checking";

              return (
                <div
                  key={index}
                  className={`flex items-center justify-between p-3 border-2 rounded-none transition-colors ${
                    isCurrentStep && !isCompleted && !isChecking
                      ? "border-[#2F6B4F] bg-[#F0F8F5]"
                      : isCompleted
                      ? "border-gray-200 bg-gray-50"
                      : "border-gray-200 bg-white"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    {isCompleted ? (
                      <span className="text-[#2F6B4F] font-geist text-lg">✓</span>
                    ) : isChecking ? (
                      <span className="text-[#2F6B4F] font-geist text-sm animate-pulse">⋯</span>
                    ) : (
                      <span className="text-gray-400 font-geist text-lg">{index + 1}</span>
                    )}
                    <span
                      className={`font-geist text-sm ${
                        isCurrentStep && !isCompleted && !isChecking
                          ? "font-semibold text-reltext"
                          : isCompleted
                          ? "text-gray-500"
                          : "text-gray-400"
                      }`}
                    >
                      {step}
                    </span>
                  </div>
                  {isChecking && (
                    <span className="font-geist text-xs italic text-[#2F6B4F]">
                      AI checking...
                    </span>
                  )}
                </div>
              );
            })}
          </div>

          {/* Thumbnail Previews */}
          {stepStatuses.some((status) => status === "completed") && (
            <div className="mb-8">
              <div className="flex gap-3 justify-center flex-wrap">
                {IMAGE_STEPS.map((step, index) => {
                  const isCompleted = stepStatuses[index] === "completed";
                  const previewUrl = previewUrls[index];

                  if (!isCompleted || !previewUrl) return null;

                  return (
                    <div
                      key={index}
                      className="relative w-20 h-20 bg-[#F7F5F2] border-2 border-gray-300 rounded-none overflow-hidden flex items-center justify-center"
                    >
                      <img
                        src={previewUrl}
                        alt={step}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Current Step Indicator */}
          {currentStep < IMAGE_STEPS.length && stepStatuses[currentStep] === "pending" && (
            <p className="font-geist text-sm font-medium text-reltext mb-6">
              Current: {IMAGE_STEPS[currentStep]}
            </p>
          )}

          {/* Upload Button - Only show for current pending step */}
          {currentStep < IMAGE_STEPS.length && stepStatuses[currentStep] === "pending" && (
            <label className="inline-block">
              <input
                type="file"
                accept="image/*"
                onChange={handleFileUpload}
                className="hidden"
              />
              <span className="inline-block px-8 py-3 font-geist text-base font-medium text-white bg-[#2F6B4F] rounded-none hover:bg-opacity-90 focus:outline-none focus:ring-2 focus:ring-relgreen focus:ring-offset-2 transition-colors cursor-pointer">
                Upload Image
              </span>
            </label>
          )}

          {/* AI Confidence Message */}
          {(() => {
            // Show message when a step is being verified
            if (stepStatuses.some(status => status === "checking")) {
              return (
                <p className="font-geist text-xs italic text-gray-600 mb-6 mt-6">
                  Image received. Verifying quality…
                </p>
              );
            }
            // Show verified message if we have completed steps and no step is currently checking
            if (stepStatuses.some(status => status === "completed") && 
                !stepStatuses.some(status => status === "checking")) {
              return (
                <p className="font-geist text-xs italic text-[#A7C4B5] mb-6 mt-6">
                  Image quality verified ✓
                </p>
              );
            }
            return null;
          })()}

          {/* Continue Button */}
          <button
            disabled={!allStepsCompleted}
            onClick={handleContinue}
            className={`mt-6 w-full py-3 font-geist text-base font-medium text-white rounded-none transition-colors focus:outline-none focus:ring-2 focus:ring-relgreen focus:ring-offset-2 ${
              allStepsCompleted
                ? "bg-[#2F6B4F] hover:bg-opacity-90 cursor-pointer"
                : "bg-gray-400 cursor-not-allowed"
            }`}
          >
            Continue
          </button>
        </div>
      </div>
    </div>
  );
}
