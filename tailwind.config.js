/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    // 💡 重点加这一行，告诉 Tailwind 去 src 文件夹下扫描你的 tsx 代码
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {},
  },
  plugins: [],
};
