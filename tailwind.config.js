/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        navy: {
          900: "#0F2E56", // น้ำเงินเข้มสุด - หัวข้อ, ปุ่มหลัก hover
          800: "#153F73", // น้ำเงินหลัก - ปุ่ม, โลโก้
          700: "#1B4F91", // น้ำเงินกลาง - active state
          600: "#2563AB", // น้ำเงินอ่อนลง - ลิงก์, ไอคอน
          100: "#E8F0FB", // น้ำเงินอ่อนมาก - พื้นหลัง active/hover ใน sidebar
          50: "#F4F8FD",
        },
        gold: {
          100: "#FCEFD8",
          300: "#F0C36B",
          500: "#E0A526", // ทอง - ใช้ประดับเล็กน้อยเท่านั้น (โลโก้/สถานะ)
          600: "#B9840F",
        },
        // ค่าจริงของ paper/ink อยู่ใน src/styles/index.css (มีชุดโหมดสว่างและมืด)
        paper: {
          50: "rgb(var(--paper-50) / <alpha-value>)",
          100: "rgb(var(--paper-100) / <alpha-value>)",
        },
        ink: {
          900: "rgb(var(--ink-900) / <alpha-value>)",
          600: "rgb(var(--ink-600) / <alpha-value>)",
          500: "rgb(var(--ink-500) / <alpha-value>)",
          300: "rgb(var(--ink-300) / <alpha-value>)",
        },
        sage: { 600: "#2F8558", 100: "#E3F3E9" }, // อนุมัติ
        brick: { 600: "#C22B22", 100: "#FBE7E5" }, // ปฏิเสธ
        amber: { 600: "#B7791F", 100: "#FCF1DC" }, // รออนุมัติ
      },
      fontFamily: {
        display: ['"Sarabun"', "sans-serif"],
        body: ['"Sarabun"', "sans-serif"],
        mono: ['"IBM Plex Mono"', '"Sarabun"', "monospace"],
      },
      boxShadow: {
        card: "0 1px 2px rgba(15,46,86,0.04), 0 4px 14px rgba(15,46,86,0.06)",
      },
    },
  },
  plugins: [],
};
