import paths from "./solar.json";

// Solar by 480 Design, CC BY 4.0. Regenerate with node scripts/solar-icons.mjs.
export function Icon({ name, size = 20 }: { name: keyof typeof paths; size?: number }) {
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24"
    dangerouslySetInnerHTML={{ __html: paths[name] }} />;
}
