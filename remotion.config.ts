import { Config } from "@remotion/cli/config";
import fs from "node:fs";

Config.setVideoImageFormat("jpeg");
Config.setJpegQuality(92);
Config.setOverwriteOutput(true);
Config.setConcurrency(2);

// En el entorno en la nube ya hay un Chrome headless instalado: lo usamos
// para no depender de la descarga automática de Remotion.
const preinstalled = [
  process.env.REMOTION_BROWSER,
  "/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell",
].filter(Boolean) as string[];
const found = preinstalled.find((p) => fs.existsSync(p));
if (found) Config.setBrowserExecutable(found);
