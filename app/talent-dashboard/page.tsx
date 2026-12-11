"use client";
import { useState } from "react";
import { ProfileManager } from "@/components/talent/profile-manager";
import { AuthController } from "@/components/auth/auth-controller";

export default function TalentDashboard() {
  return (
    <div className="container mx-auto p-6 space-y-8">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold">Talent Dashboard</h1>
        <AuthController />
      </div>
      
      <div className="grid md:grid-cols-3 gap-8">
        <div className="md:col-span-2">
          <ProfileManager />
        </div>
        
        <div className="bg-slate-50 p-6 rounded-lg border border-slate-200">
          <h2 className="text-lg font-bold mb-4">Subscription</h2>
          <p className="text-sm text-slate-600 mb-4">You are on the Free plan.</p>
          <button className="w-full bg-slate-800 text-white py-2 rounded">Upgrade to Pro</button>
        </div>
      </div>
    </div>
  );
}
