import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { SidebarLeftIcon } from "@/components/ui/icons";
import { ControlTooltip, TooltipProvider } from "@/components/ui/tooltip";
import { mountContentsDrawer } from "@/lib/contents-drawer";

export default function SidebarToggle() {
  const trigger = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);
  useEffect(() => mountContentsDrawer(trigger.current!, setOpen), []);
  const action = open ? "Hide sidebar" : "Show sidebar";

  return (
    <TooltipProvider><ControlTooltip tip={action}>
      <Button ref={trigger} type="button" variant="ghost" size="icon" data-drawer-toggle="left"
        className="aria-expanded:bg-ink/5 aria-expanded:hover:bg-settings-control [@media(scripting:none)]:hidden"
        aria-label={action} aria-controls="left-aside" aria-expanded={open}>
        <SidebarLeftIcon />
      </Button>
    </ControlTooltip></TooltipProvider>
  );
}
