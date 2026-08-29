import nextCoreWebVitals from "eslint-config-next/core-web-vitals";
import nextTypescript from "eslint-config-next/typescript";

const eslintConfig = [
    ...nextCoreWebVitals,
    ...nextTypescript,
    {
        ignores: ["out/**", ".next/**", "node_modules/**"],
    },
    {
        files: ["next.config.js", "postcss.config.js", "lint-staged.config.js"],
        rules: {
            "@typescript-eslint/no-require-imports": "off",
        },
    },
];

export default eslintConfig;
