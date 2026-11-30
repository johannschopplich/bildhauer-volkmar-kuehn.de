import antfu from "@antfu/eslint-config";

export default antfu(
  {
    stylistic: false,
    ignores: ["**/site/plugins/*/index.js", "**/vendor/**"],
  },
  {
    rules: {
      // Ignore rules clashing with Oxfmt
      "unicorn/number-literal-case": "off",
    },
  },
);
