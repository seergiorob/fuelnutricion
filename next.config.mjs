const config = {
  devIndicators: false,
  distDir:
    process.env.TEST_MENU && process.env.NODE_ENV === "development"
      ? ".next-test"
      : ".next",
};
export default config;
