"use client";

// @AI-DIRECTIVE: DO NOT modify the design, layout, or styling of this page or its components 
// unless the user EXPLICITLY requests a redesign.
// Keep this current version exactly as it is.

import { HeroStrategyCanvas } from "@/components/expert-hub/hero-strategy-canvas";
import { VerifiedImpactGallery } from "@/components/expert-hub/verified-impact-gallery";
import { FractionalMenu } from "@/components/expert-hub/fractional-menu";
import { TeamPods } from "@/components/expert-hub/team-pods";
import { AvailabilityHeatmap } from "@/components/expert-hub/availability-heatmap";
import { EscrowVault } from "@/components/expert-hub/escrow-vault";
import { ActiveProjectCommand } from "@/components/expert-hub/active-project-command";
import { NeuralHeroSearch } from "@/components/expert-hub/neural-hero-search";
import { EliteTalentShowcase } from "@/components/expert-hub/elite-talent-showcase";
import { ExpertGuilds } from "@/components/expert-hub/expert-guilds";

export default function ExpertHubPage() {
  return (
    <>
      <NeuralHeroSearch />
      <EliteTalentShowcase />
      <ExpertGuilds />
      <VerifiedImpactGallery />
      <FractionalMenu />
      <TeamPods />
      <AvailabilityHeatmap />
      <EscrowVault />
      <HeroStrategyCanvas />
      <ActiveProjectCommand />
    </>
  );
}
