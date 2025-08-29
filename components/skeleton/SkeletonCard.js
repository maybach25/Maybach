"use client";
import React from "react";

export default function SkeletonCard() {
  return (
    <div className="border rounded-lg p-4 shadow-sm bg-gray-200 animate-pulse h-[140px]">
      <div className="h-4 w-1/2 bg-gray-300 rounded mb-4"></div>
      <div className="h-3 w-3/4 bg-gray-300 rounded mb-2"></div>
      <div className="h-3 w-1/2 bg-gray-300 rounded mb-2"></div>
      <div className="h-3 w-1/3 bg-gray-300 rounded"></div>
    </div>
  );
}
