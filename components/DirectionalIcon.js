"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { useUISettings } from "@/components/UISettingsProvider";

/** Semantic forward chevron — points toward reading direction end. */
export function ChevronForward({ className = "", ...props }) {
  const { isRtl } = useUISettings();
  const Icon = isRtl ? ChevronLeft : ChevronRight;
  return <Icon className={className} aria-hidden {...props} />;
}

/** Semantic back chevron — points toward reading direction start. */
export function ChevronBack({ className = "", ...props }) {
  const { isRtl } = useUISettings();
  const Icon = isRtl ? ChevronRight : ChevronLeft;
  return <Icon className={className} aria-hidden {...props} />;
}
