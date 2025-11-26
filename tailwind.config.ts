  // tailwind.config.ts
  import type { Config } from "tailwindcss";

  export default {
    content: [
      "./src/**/*.{js,jsx,ts,tsx}", // Adjust to your project's file structure
    ],
    theme: {
      extend: {
        // Your custom theme extensions
      },
    },
    plugins: [
      // Your Tailwind plugins
    ],
  } satisfies Config; // Ensures your config adheres to Tailwind's Config type