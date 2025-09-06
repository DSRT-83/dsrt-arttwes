import type { Config } from "tailwindcss";

const config: Config = {
  content: [
      "./pages/**/*.{js,ts,jsx,tsx,mdx}",
          "./components/**/*.{js,ts,jsx,tsx,mdx}",
              "./app/**/*.{js,ts,jsx,tsx,mdx}",
                ],
                  theme: {
                      extend: {
                            colors: {
                                    accent: "#00ffd5",
                                            bg1: "#0f2027",
                                                    bg2: "#2c5364",
                                                            card: "#0d2a30",
                                                                    muted: "#cde9e9",
                                                                          },
                                                                                fontFamily: {
                                                                                        inter: ["Inter", "system-ui", "sans-serif"],
                                                                                              },
                                                                                                    keyframes: {
                                                                                                            fall: {
                                                                                                                      to: { transform: "translateY(300vh)" },
                                                                                                                              },
                                                                                                                                    },
                                                                                                                                          animation: {
                                                                                                                                                  fall: "fall 6s linear infinite",
                                                                                                                                                        },
                                                                                                                                                            },
                                                                                                                                                              },
                                                                                                                                                                plugins: [],
                                                                                                                                                                };
                                                                                                                                                                export default config;