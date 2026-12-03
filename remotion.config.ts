import { Config } from "@remotion/cli/config";

Config.setOverwriteOutput(true);
// PNG frames keep the alpha channel so overlays can be rendered with transparency.
Config.setVideoImageFormat("png");
