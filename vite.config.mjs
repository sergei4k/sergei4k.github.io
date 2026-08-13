export default defineConfig({
  base: "/sergei4k/",
  plugins: [react(), tailwindcss()],
  build: {
    rollupOptions: {
      input: {
        main: "index.html",
        photography: "photography.html",
      },
    },
  },
});
