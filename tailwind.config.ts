import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        ink: "#112136",
        mist: "#EDF3F7",
        cloud: "#F7FAFC",
        sand: "#F4EEE8",
        teal: "#0F8B8D",
        coral: "#ED6A5A",
        gold: "#D7A54D",
        slate: "#5B6B7B"
      },
      fontFamily: {
        sans: [
          "ui-sans-serif",
          "system-ui",
          "sans-serif"
        ]
      },
      boxShadow: {
        panel: "0 20px 45px rgba(17, 33, 54, 0.12)",
        soft: "0 10px 30px rgba(17, 33, 54, 0.08)"
      },
      backgroundImage: {
        "hero-mesh": "radial-gradient(circle at top left, rgba(15, 139, 141, 0.16), transparent 30%), radial-gradient(circle at top right, rgba(215, 165, 77, 0.16), transparent 35%), linear-gradient(180deg, #f9fbfd 0%, #edf3f7 100%)"
      }
    }
  },
  plugins: []
};

export default config;
