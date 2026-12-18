import { useEffect, useRef, useState } from "react";
import { cn } from "cn";
import { Button } from "@/components/ui/button";
import { CheckIcon, ChevronRightIcon, CloseIcon, ContrastIcon, LineHeightIcon, ParagraphSpacingIcon, SettingsIcon } from "@/components/ui/icons";
import { Popover, PopoverClose, PopoverContent, PopoverHeader, PopoverTitle, PopoverTrigger } from "@/components/ui/popover";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { ControlTooltip, TooltipProvider } from "@/components/ui/tooltip";
import { getReaderPreferences, preferenceEvent, readerDefaults, readerOptions, resetReadingSettings, setReaderPreference, sizeSteps, type ReaderPreferences } from "@/lib/reader-preferences";

const themeTips = {
  original: "Classic ink and paper",
  quiet: "Soft, cool greys",
  paper: "Warm ivory paper",
  bold: "Larger, heavier text with strong contrast",
  calm: "Earthy, muted browns",
  focus: "Muted olive tones",
};
const titleCase = (word: string) => word.charAt(0).toUpperCase() + word.slice(1);
const modes = readerOptions.colorMode.map(value => ({ value, label: titleCase(value) }));

function TextSizeControl({ size }: { size: ReaderPreferences["readerSize"] }) {
  const smaller = sizeSteps.findLast(step => Number(step) < Number(size));
  const larger = sizeSteps.find(step => Number(step) > Number(size));
  return (
    <div role="group" aria-label="Book text size"
      className="grid grid-cols-3">
      <ControlTooltip tip="Make book text and equations smaller">
        <Button variant="outline" aria-label="Decrease text size" aria-controls="reader-manuscript"
          disabled={!smaller} onClick={() => smaller && setReaderPreference("readerSize", smaller)}
          className="min-h-touch-target rounded-e-none">
          <span aria-hidden="true" className="font-serif text-base leading-none">A−</span>
        </Button>
      </ControlTooltip>
      <output aria-label="Current book text size" className="grid place-items-center border-y border-rule font-mono text-meta">{size}%</output>
      <ControlTooltip tip="Make book text and equations larger">
        <Button variant="outline" aria-label="Increase text size" aria-controls="reader-manuscript"
          disabled={!larger} onClick={() => larger && setReaderPreference("readerSize", larger)}
          className="min-h-touch-target rounded-s-none">
          <span aria-hidden="true" className="font-serif text-lede leading-none">A+</span>
        </Button>
      </ControlTooltip>
    </div>
  );
}

function DarkMode({ mode }: { mode: ReaderPreferences["colorMode"] }) {
  const [systemDark, setSystemDark] = useState(false);
  useEffect(() => {
    const query = window.matchMedia("(prefers-color-scheme: dark)");
    const sync = () => setSystemDark(query.matches);
    sync();
    query.addEventListener("change", sync);
    return () => query.removeEventListener("change", sync);
  }, []);
  const dark = mode === "automatic" ? systemDark : mode === "dark";
  return (
    <ControlTooltip tip="Toggle dark mode">
      <Button variant="outline" aria-label="Dark mode" aria-pressed={dark}
        onClick={() => setReaderPreference("colorMode", dark ? "light" : "dark")}
        className="min-h-touch-target aria-pressed:border-ink aria-pressed:bg-ink aria-pressed:text-canvas">
        <ContrastIcon data-icon="inline-start" />Dark
      </Button>
    </ControlTooltip>
  );
}

function AppearanceControl({ mode }: { mode: ReaderPreferences["colorMode"] }) {
  return (
    <Select items={modes} value={mode} onValueChange={value => {
      if (value) setReaderPreference("colorMode", value);
    }}>
      <ControlTooltip tip={mode === "automatic" ? "Appearance follows your device. Choose a mode." : `${titleCase(mode)} appearance. Choose a mode.`}>
        <SelectTrigger aria-label="Appearance" className="w-full min-h-touch-target px-phi-1">
          <ContrastIcon />
          <span className="me-auto">Appearance</span>
          <SelectValue className="flex-none">
            {titleCase(mode)}
          </SelectValue>
        </SelectTrigger>
      </ControlTooltip>
      <SelectContent align="end" sideOffset={6}>
        <SelectGroup>
          {modes.map(item => <SelectItem key={item.value} value={item.value} className="pointer-coarse:min-h-touch-target">{item.label}</SelectItem>)}
        </SelectGroup>
      </SelectContent>
    </Select>
  );
}

function ThemeGrid({ theme }: { theme: ReaderPreferences["readerTheme"] }) {
  return (
    <RadioGroup aria-label="Theme" value={theme} className="gap-phi-0"
      onValueChange={(value: ReaderPreferences["readerTheme"]) => setReaderPreference("readerTheme", value)}>
      {readerOptions.readerTheme.map(option =>
        <ControlTooltip key={option} tip={themeTips[option]}>
          <RadioGroupItem value={option} data-reader-theme={option}>
            {theme === option && <CheckIcon className="absolute end-phi-tight top-phi-tight size-phi-2" />}
            <span aria-hidden="true" className="font-theme text-heading leading-tight [font-weight:var(--book-weight)]">Aa</span>
            {titleCase(option)}
          </RadioGroupItem>
        </ControlTooltip>
      )}
    </RadioGroup>
  );
}

const faces = { auto: "font-theme", sans: "font-interface", serif: "font-serif", mono: "font-mono" };
const iconScale = { tight: "scale-y-60", normal: "scale-y-85", loose: "scale-y-110" };

function SpacingControl({ setting, value }: {
  setting: "readerLeading" | "readerFlow";
  value: ReaderPreferences["readerLeading"];
}) {
  const label = setting === "readerLeading" ? "Line height" : "Paragraph spacing";
  const Icon = setting === "readerLeading" ? LineHeightIcon : ParagraphSpacingIcon;
  return (
    <div className="grid gap-phi-tight">
      <span className="font-bold">{label}</span>
      <RadioGroup aria-label={label} value={value}
        onValueChange={(next: typeof value) => setReaderPreference(setting, next)}>
        {readerOptions[setting].map(level =>
          <RadioGroupItem key={level} variant="spacing" value={level}>
            <Icon className={cn("size-phi-2 [&_path]:[vector-effect:non-scaling-stroke]", iconScale[level])} />
            {titleCase(level)}
          </RadioGroupItem>
        )}
      </RadioGroup>
    </div>
  );
}

const panelAction = "min-h-phi-3 gap-phi-0 px-phi-1 pointer-coarse:min-h-touch-target";

function SettingsPanel({ reader, preferences }: { reader: boolean; preferences: ReaderPreferences }) {
  const [custom, setCustom] = useState(false);
  const customise = useRef<HTMLButtonElement>(null);
  const typefaces = useRef<HTMLDivElement>(null);
  const [announcement, announce] = useState("");
  useEffect(() => {
    if (!announcement) return;
    const timer = window.setTimeout(() => announce(""), 2000);
    return () => window.clearTimeout(timer);
  }, [announcement]);

  function changePanel(next: boolean) {
    setCustom(next);
    requestAnimationFrame(() => {
      const target = next ? typefaces.current?.querySelector<HTMLElement>('[aria-checked="true"]') : customise.current;
      target?.focus({ preventScroll: true });
    });
  }

  return (
    <>
      <PopoverHeader>
        <PopoverTitle>{custom ? "Typography" : reader ? "Reading settings" : "Appearance"}</PopoverTitle>
        <ControlTooltip tip="Close settings">
          <PopoverClose aria-label={reader ? "Close reading settings" : "Close settings"} render={<Button variant="ghost" size="icon"
            className="size-phi-3 hover:bg-ink/5" />}>
            <CloseIcon />
          </PopoverClose>
        </ControlTooltip>
      </PopoverHeader>
      <Separator role="presentation" />
      <div className="grid pt-phi-2">
        <div inert={custom} className={cn("col-start-1 row-start-1 flex flex-col justify-between gap-phi-2", custom && "invisible")}>
          {reader ? (
            <div className="grid grid-cols-[2fr_1fr] gap-phi-1">
              <TextSizeControl size={preferences.readerSize} />
              <DarkMode mode={preferences.colorMode} />
            </div>
          ) : <AppearanceControl mode={preferences.colorMode} />}
          <ThemeGrid theme={preferences.readerTheme} />
          {reader && <Button ref={customise} variant="outline" className={panelAction} onClick={() => changePanel(true)}>
            <SettingsIcon data-icon="inline-start" />Customise
            <ChevronRightIcon data-icon="inline-end" className="ms-auto" />
          </Button>}
        </div>
        {reader && <div inert={!custom} className={cn("col-start-1 row-start-1 flex flex-col justify-between gap-phi-1", !custom && "invisible")}>
          <div className="grid gap-phi-tight">
            <span className="font-bold">Typeface</span>
            <RadioGroup ref={typefaces} aria-label="Typeface" value={preferences.readerFace} className="grid-cols-4"
              onValueChange={(value: ReaderPreferences["readerFace"]) => setReaderPreference("readerFace", value)}>
              {readerOptions.readerFace.map(face =>
                <RadioGroupItem key={face} variant="face" value={face}>
                  <span aria-hidden="true" className={cn("text-heading leading-tight", faces[face])}>Ag</span>
                  {titleCase(face)}
                </RadioGroupItem>
              )}
            </RadioGroup>
          </div>
          <SpacingControl setting="readerLeading" value={preferences.readerLeading} />
          <SpacingControl setting="readerFlow" value={preferences.readerFlow} />
          <div className="flex justify-between gap-phi-1 border-t border-rule pt-phi-1">
            <Button variant="outline" className={panelAction}
              onClick={() => { resetReadingSettings(); announce("Reading settings reset"); }}>Reset</Button>
            <Button variant="outline" className={panelAction} onClick={() => changePanel(false)}>
              <CheckIcon data-icon="inline-start" />Done
            </Button>
          </div>
          <span role="status" className="sr-only">{announcement}</span>
        </div>}
      </div>
    </>
  );
}

export default function ReadingSettings({ reader = false }: { reader?: boolean }) {
  const [preferences, setPreferences] = useState(readerDefaults);
  const title = reader ? "Reading settings" : "Appearance settings";
  useEffect(() => {
    const refresh = () => setPreferences(getReaderPreferences());
    refresh();
    window.addEventListener(preferenceEvent, refresh);
    return () => window.removeEventListener(preferenceEvent, refresh);
  }, []);

  return (
    <TooltipProvider><Popover>
      <ControlTooltip tip={reader ? "Adjust type, spacing and theme" : "Change site appearance and theme"}>
        <PopoverTrigger aria-label={title} render={<Button variant="outline" size="header" className="aria-expanded:bg-ink aria-expanded:text-canvas" />}>
          <span aria-hidden="true" className="font-serif text-base leading-none">Aa</span>
          <span className={reader ? "max-sm:sr-only" : "min-[24rem]:max-sm:sr-only"}>{reader ? "Settings" : "Appearance"}</span>
        </PopoverTrigger>
      </ControlTooltip>
      <PopoverContent align="end" mobileSheet={reader}>
        <SettingsPanel reader={reader} preferences={preferences} />
      </PopoverContent>
    </Popover></TooltipProvider>
  );
}
