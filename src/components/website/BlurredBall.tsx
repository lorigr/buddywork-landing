import React from "react";

export default function BlurredBall() {
  return (
    <div
      className="motion-preset-blur-up-lg absolute left-1/2 top-[33%] z-0 -translate-x-1/2 -translate-y-1/2 transform blur-3xl motion-duration-[2500ms] motion-delay-[3600ms] lg:scale-[200%]
"
    >
      <div className="absolute -left-4 top-0 h-72 w-72 animate-blob rounded-full bg-primary opacity-[0.15] mix-blend-multiply blur-xl filter "></div>
      <div className="animation-delay-2000 absolute -right-4 top-0 h-72 w-72 animate-blob rounded-full bg-secondary opacity-[0.14] mix-blend-multiply blur-xl filter"></div>
      <div className="animation-delay-4000 absolute -bottom-8 left-20 h-72 w-72 animate-blob rounded-full bg-primary opacity-[0.2] mix-blend-multiply blur-xl filter"></div>
      <div className="relative m-8 space-y-4 opacity-0">
        <div className="flex items-center justify-between space-x-8 rounded-lg bg-white p-5">
          <div className="flex-1">
            <div className="h-4 w-48 rounded bg-gray-300"></div>
          </div>
          <div>
            <div className="h-6 w-24 rounded-lg bg-purple-300"></div>
          </div>
        </div>
        <div className="flex items-center justify-between space-x-8 rounded-lg bg-white p-5">
          <div className="flex-1">
            <div className="h-4 w-56 rounded bg-gray-300"></div>
          </div>
          <div>
            <div className="h-6 w-20 rounded-lg bg-yellow-300"></div>
          </div>
        </div>
        <div className="flex items-center justify-between space-x-8 rounded-lg bg-white p-5">
          <div className="flex-1">
            <div className="h-4 w-44 rounded bg-gray-300"></div>
          </div>
          <div>
            <div className="h-6 w-28 rounded-lg bg-pink-300"></div>
          </div>
        </div>
      </div>
    </div>
  );
}
