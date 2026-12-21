import { defineCloudflareConfig } from "@opennextjs/cloudflare";

export default {
  ...defineCloudflareConfig(),
  // OpenNext runs this command itself with standalone output enabled.
  // Using `npx next build` avoids calling the package.json "build" script again.
  buildCommand: "npx next build",
};
