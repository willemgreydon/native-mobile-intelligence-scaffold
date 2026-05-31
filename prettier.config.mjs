const config = {
  semi: true,
  singleQuote: false,
  tabWidth: 2,
  trailingComma: "es5",
  printWidth: 100,
  overrides: [
    {
      files: ["*.md"],
      options: { proseWrap: "preserve" },
    },
  ],
};

export default config;
