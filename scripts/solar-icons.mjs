// Pick only the Solar icons referenced by the UI. Keep the full collection out of client bundles.
import { icons } from "@iconify-json/solar";
import { writeFileSync } from "node:fs";

const names = ["magnifier","arrow-right","arrow-left","arrow-right-up","bookmark","map-point","user-circle","tuning-2","map","list","widget-4","hamburger-menu","close-circle","compass"];
const paths = Object.fromEntries(names.map(name => [name, icons.icons[name + "-linear"].body]));
writeFileSync("src/components/ui/solar.json", JSON.stringify(paths, null, 2) + "\n");
