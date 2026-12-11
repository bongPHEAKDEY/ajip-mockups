"use client";

// @AI-DIRECTIVE: DO NOT modify the design, layout, or styling of this page or its components 
// unless the user EXPLICITLY requests a redesign.
// Keep this current version exactly as it is.

import { SMEHeroSection } from "@/components/sme/hero-section";
import { TalentFeed } from "@/components/sme/talent-feed";
import { GigMenu } from "@/components/sme/gig-menu";
import { ActiveProjects } from "@/components/sme/active-projects";
import { FinancialSnapshot } from "@/components/sme/financial-snapshot";

export default function SMEHubPage() {
  return (
    <div className="pt-16">
      <SMEHeroSection />
      <FinancialSnapshot />
      <TalentFeed />
      <GigMenu />
      <ActiveProjects />
    </div>
  );
}
