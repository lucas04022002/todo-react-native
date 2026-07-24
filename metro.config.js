const path = require("path");
const { getDefaultConfig } = require("expo/metro-config");

const config = getDefaultConfig(__dirname);

const zustandEntries = {
  zustand: "index.js",
  "zustand/middleware": "middleware.js",
};

config.resolver.resolveRequest = (context, moduleName, platform) => {
  const entry = zustandEntries[moduleName];

  if (entry) {
    return {
      filePath: path.resolve(__dirname, "node_modules", "zustand", entry),
      type: "sourceFile",
    };
  }

  return context.resolveRequest(context, moduleName, platform);
};

module.exports = config;
