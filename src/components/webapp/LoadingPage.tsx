"use client";
import React, { useState, useEffect } from "react";
import Image from "next/image";

export default function LoadingPage() {
  const whitelabelIconPath =
    process.env.NEXT_PUBLIC_WHITELABEL_ICON_PATH || "/loading.gif";

  return (
    <div className="fixed left-0 top-0 z-40 flex h-full w-full animate-none items-center justify-center bg-base-100 bg-opacity-75 backdrop-blur-lg">
      <Image
        width={40}
        height={40}
        src={whitelabelIconPath}
        alt="Loading..."
        priority={true}
        className="z-50 h-16 w-16 md:h-20 md:w-20 lg:h-24 lg:w-24"
      />
    </div>
  );
}
