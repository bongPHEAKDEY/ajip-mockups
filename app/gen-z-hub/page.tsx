"use client";

import { useState } from "react";
import { HeroSection, GenZSandboxState, UniversityId } from "@/components/gen-z/hero-section";
import { InternshipSpotlight } from "@/components/gen-z/internship-spotlight";
import { DiscoveryFeed } from "@/components/gen-z/discovery-feed";
import { UniversityHub } from "@/components/gen-z/university-hub";
import { ScholarshipCarousel } from "@/components/gen-z/scholarship-carousel";

export default function GenZHubPage() {
  const [sandboxState, setSandboxState] = useState<GenZSandboxState>({
    uni: "rupp",
    track: "design",
    workType: "all",
    district: "all",
  });

  const handleSelectUniversity = (uni: UniversityId) => {
    setSandboxState((prev) => ({ ...prev, uni }));
  };

  return (
    <div className="selection:bg-cyan-500/30">
      <HeroSection
        sandboxState={sandboxState}
        onSandboxChange={setSandboxState}
      />
      <InternshipSpotlight sandboxState={sandboxState} />
      <DiscoveryFeed sandboxState={sandboxState} />
      <UniversityHub
        sandboxState={sandboxState}
        onSelectUniversity={handleSelectUniversity}
      />
      <ScholarshipCarousel />
    </div>
  );
}
