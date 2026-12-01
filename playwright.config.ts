import { defineConfig } from "@playwright/test";

const PORT = 3100;
const gl = ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"];

export default defineConfig({
  testDir: "tests/e2e",
  timeout: 45_000,
  fullyParallel: true,
  reporter: [["list"]],
  use: { baseURL: `http://localhost:${PORT}`, viewport: { width: 1280, height: 800 } },
  projects: [
    { name: "chromium", grepInvert: /@nowebgl/, use: { launchOptions: { args: gl } } },
    { name: "nowebgl", grep: /@nowebgl/, use: { launchOptions: { args: ["--disable-3d-apis"] } } },
  ],
  webServer: {
    command: `npm run build && npx next start -p ${PORT}`,
    url: `http://localhost:${PORT}`,
    reuseExistingServer: true,
    timeout: 240_000,
  },
});
