import { Check, Clock3, Moon, Sun } from "lucide-react";

const choices = [
  { value: "auto", label: "Auto", Icon: Clock3 },
  { value: "light", label: "Day", Icon: Sun },
  { value: "dark", label: "Night", Icon: Moon },
];

export default function ThemeToggle() {
  return (
    <div className="sky-picker">
      <button id="theme" type="button" className="icon" aria-label="Choose atmosphere"
        aria-expanded="false" aria-controls="sky-mode">
        <Sun size={17} /><Moon size={17} />
      </button>
      <div id="sky-mode" role="group" aria-label="Atmosphere" hidden>
        {choices.map(({ value, label, Icon }) => (
          <button key={value} type="button" data-sky={value} aria-pressed={value === "auto"}>
            <Icon size={17} aria-hidden="true" />
            <span>{label}{value === "auto" && <small>Mumbai time</small>}</span>
            <Check size={16} strokeWidth={2.5} aria-hidden="true" />
          </button>
        ))}
      </div>
    </div>
  );
}
