import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = [
  ...nextVitals,
  ...nextTs,
  {
    ignores: ["old-frontend/**", ".next/**", "public/assets/source/**"],
  },
];

export default eslintConfig;
