"use client";

import { Toaster } from "sonner";
import { useUISettings } from "@/components/UISettingsProvider";

export default function AppToaster() {
  const { isRtl } = useUISettings();
  return (
    <Toaster
      position={isRtl ? "bottom-left" : "bottom-right"}
      richColors
      closeButton
      dir={isRtl ? "rtl" : "ltr"}
    />
  );
}
