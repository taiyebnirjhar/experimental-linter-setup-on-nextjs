module.exports = {
  extends: ["@commitlint/config-conventional"],
  rules: {
    // Increase body limit to 1000 (standard is 72)
    "body-max-line-length": [2, "always", 1000],

    // Increase header to 200 (standard is 72).
    // This allows long descriptions without being infinite.
    "header-max-length": [2, "always", 200],

    // Disable case checking.
    // This allows proper nouns like 'ESLint', 'Bun', 'MacBook'.
    "subject-case": [0],

    // Keep the 'no period' rule but set to Warning (1) instead of Error (2).
    // Or just turn it off [0] if you prefer periods.
    "subject-full-stop": [0],
  },
};
