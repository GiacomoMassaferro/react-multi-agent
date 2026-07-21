/** @type {import('oxlint').LinterConfig} */
export default {
  $schema: "https://raw.githubusercontent.com/oxc-project/oxlint/main/schemas/oxlint.config.schema.json",
  rules: {
    "@typescript-eslint/explicit-function-return-type": "off",
    "@typescript-eslint/no-unused-vars": "off",
    "no-console": "warn",
  },
};
