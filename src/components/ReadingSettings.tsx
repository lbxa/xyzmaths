import { memo, useEffect, useRef, useState } from "react";
import { cn } from "cn";
import { Button } from "@/components/ui/button";
import { CheckIcon, CloseIcon, ContrastIcon, LineHeightIcon, ParagraphSpacingIcon, SettingsIcon } from "@/components/ui/icons";
import { Popover, PopoverClose, PopoverContent, PopoverHeader, PopoverTitle, PopoverTrigger } from "@/components/ui/popover";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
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

const TextSizeControl = memo(function TextSizeControl({ size }: { size: ReaderPreferences["readerSize"] }) {
  const smaller = sizeSteps.findLast(step => Number(step) < Number(size));
  const larger = sizeSteps.find(step => Number(step) > Number(size));
  return (
    <div role="group" aria-label="Book text size" className="grid grid-cols-3 rounded-control bg-ink/8">
      <ControlTooltip tip="Make book text and equations smaller">
        <Button variant="ghost" size="touch" aria-label="Decrease text size" aria-controls="reader-manuscript"
          disabled={!smaller} onClick={() => smaller && setReaderPreference("readerSize", smaller)}>
          <span aria-hidden="true" className="leading-none">A</span>
        </Button>
      </ControlTooltip>
      <output aria-label="Current book text size" className="grid place-items-center text-meta tabular-nums">{size}%</output>
      <ControlTooltip tip="Make book text and equations larger">
        <Button variant="ghost" size="touch" aria-label="Increase text size" aria-controls="reader-manuscript"
          disabled={!larger} onClick={() => larger && setReaderPreference("readerSize", larger)}>
          <span aria-hidden="true" className="text-lede leading-none">A</span>
        </Button>
      </ControlTooltip>
    </div>
  );
});

const DarkMode = memo(function DarkMode({ mode }: { mode: ReaderPreferences["colorMode"] }) {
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
      <Button variant="soft" size="touch" aria-label="Dark mode" aria-pressed={dark}
        onClick={() => setReaderPreference("colorMode", dark ? "light" : "dark")}>
        <ContrastIcon className="size-(--text-lede) group-aria-pressed/button:rotate-180" />
      </Button>
    </ControlTooltip>
  );
});

function AppearanceControl({ mode }: { mode: ReaderPreferences["colorMode"] }) {
  return (
    <Select items={modes} value={mode} onValueChange={value => {
      if (value) setReaderPreference("colorMode", value);
    }}>
      <ControlTooltip tip={mode === "automatic" ? "Appearance follows your device. Choose a mode." : `${titleCase(mode)} appearance. Choose a mode.`}>
        <SelectTrigger aria-label="Appearance" className="w-full min-h-touch-target">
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

const ThemeGrid = memo(function ThemeGrid({ theme }: { theme: ReaderPreferences["readerTheme"] }) {
  return (
    <RadioGroup aria-label="Theme" value={theme} className="gap-phi-0"
      onValueChange={(value: ReaderPreferences["readerTheme"]) => setReaderPreference("readerTheme", value)}>
      {readerOptions.readerTheme.map(option =>
        <ControlTooltip key={option} tip={themeTips[option]}>
          <RadioGroupItem value={option} data-reader-theme={option}>
            {theme === option && <CheckIcon className="absolute end-phi-0 top-phi-0 size-phi-2" />}
            <span aria-hidden="true" className="font-theme text-heading leading-none [font-weight:var(--book-weight)]">Aa</span>
            {titleCase(option)}
          </RadioGroupItem>
        </ControlTooltip>
      )}
    </RadioGroup>
  );
});

const faces = { auto: "font-theme", sans: "font-book-sans", serif: "font-serif", mono: "font-mono" };
const iconScale = { tight: "scale-y-60", normal: "scale-y-85", loose: "scale-y-110" };

const SpacingControl = memo(function SpacingControl({ setting, value }: {
  setting: "readerLeading" | "readerFlow";
  value: ReaderPreferences["readerLeading"];
}) {
  const label = setting === "readerLeading" ? "Line height" : "Paragraph spacing";
  const Icon = setting === "readerLeading" ? LineHeightIcon : ParagraphSpacingIcon;
  return (
    <div className="grid gap-phi-fine">
      <span>{label}</span>
      <RadioGroup aria-label={label} value={value} className="rounded-control bg-ink/8 p-phi-tight"
        onValueChange={(next: typeof value) => setReaderPreference(setting, next)}>
        {readerOptions[setting].map(level =>
          <ControlTooltip key={level} tip={titleCase(level)}>
            <RadioGroupItem variant="spacing" value={level} aria-label={titleCase(level)}>
              <Icon className={cn("[&_path]:[vector-effect:non-scaling-stroke]", iconScale[level])} />
            </RadioGroupItem>
          </ControlTooltip>
        )}
      </RadioGroup>
    </div>
  );
});

// Both views occupy the same cell so the menu stays anchored when switching.
const panelView = "col-start-1 row-start-1 flex flex-col justify-between gap-phi-1 motion-safe:transition-[opacity,translate]";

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
      target?.focus();
    });
  }

  return (
    <>
      <PopoverHeader>
        <PopoverTitle>{custom ? "Customise" : reader ? "Reading settings" : "Appearance"}</PopoverTitle>
        <ControlTooltip tip="Close settings">
          <PopoverClose aria-label={reader ? "Close reading settings" : "Close settings"} render={<Button variant="ghost" size="icon"
            className="absolute end-phi-1 size-phi-3" />}>
            <CloseIcon className="opacity-70" />
          </PopoverClose>
        </ControlTooltip>
      </PopoverHeader>
      <div className="grid min-h-0 scroll-fade-y scroll-py-phi-2 overflow-y-auto overscroll-contain px-phi-2 pt-phi-0 pb-phi-2 [--scroll-fade-size:var(--spacing-phi-2)]">
        <div inert={custom} className={cn(panelView, custom && "-translate-x-phi-0 opacity-0")}>
          {reader ? (
            <div className="grid grid-cols-[minmax(0,1fr)_var(--spacing-phi-5)] gap-phi-0">
              <TextSizeControl size={preferences.readerSize} />
              <DarkMode mode={preferences.colorMode} />
            </div>
          ) : <AppearanceControl mode={preferences.colorMode} />}
          <ThemeGrid theme={preferences.readerTheme} />
          {reader && <Button ref={customise} variant="soft" size="touch" onClick={() => changePanel(true)}>
            <SettingsIcon data-icon="inline-start" />Customise
          </Button>}
        </div>
        {reader && <div inert={!custom} className={cn(panelView, !custom && "translate-x-phi-0 opacity-0")}>
          <div className="grid gap-phi-fine">
            <span>Typeface</span>
            <RadioGroup ref={typefaces} aria-label="Typeface" value={preferences.readerFace} className="grid-cols-4 gap-phi-tight"
              onValueChange={(value: ReaderPreferences["readerFace"]) => setReaderPreference("readerFace", value)}>
              {readerOptions.readerFace.map(face =>
                <RadioGroupItem key={face} variant="face" value={face}>
                  <span aria-hidden="true" className={cn("text-heading leading-none [font-weight:var(--book-weight)]", faces[face])}>Ag</span>
                  {titleCase(face)}
                </RadioGroupItem>
              )}
            </RadioGroup>
          </div>
          <SpacingControl setting="readerLeading" value={preferences.readerLeading} />
          <SpacingControl setting="readerFlow" value={preferences.readerFlow} />
          <div className="flex gap-phi-0">
            <Button variant="ghost" size="touch"
              onClick={() => { resetReadingSettings(); announce("Reading settings reset"); }}>Reset</Button>
            <Button variant="soft" size="touch" className="flex-1" onClick={() => changePanel(false)}>Done</Button>
          </div>
          <span role="status" className="sr-only">{announcement}</span>
        </div>}
      </div>
    </>
  );
}

export default function ReadingSettings({ reader = false }: { reader?: boolean }) {
  const [preferences, setPreferences] = useState(readerDefaults);
  const panel = useRef<HTMLDivElement>(null);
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
        <PopoverTrigger aria-label={title} render={<Button variant="ghost" size="header" />}>
          <span aria-hidden="true" className="grid size-toolbar-icon place-items-center text-lg leading-none tracking-tight">Aa</span>
          <span className={reader ? "max-sm:sr-only" : "max-md:sr-only"}>{reader ? "Settings" : "Appearance"}</span>
        </PopoverTrigger>
      </ControlTooltip>
      <PopoverContent align="end" mobileSheet={reader} ref={panel} initialFocus={panel}>
        <SettingsPanel reader={reader} preferences={preferences} />
      </PopoverContent>
    </Popover></TooltipProvider>
  );
}
