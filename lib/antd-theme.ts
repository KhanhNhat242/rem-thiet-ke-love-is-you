import type { ThemeConfig } from "antd";

// Bản sao của các token trong app/globals.css, vì antd cần giá trị màu thật để tính toán.
export const antdTheme: ThemeConfig = {
  token: {
    colorPrimary: "#8E2A4F",
    colorLink: "#8E2A4F",
    colorText: "#3B2A5C",
    colorTextPlaceholder: "#5E5470",
    colorBorder: "#8A7F9C",
    colorError: "#B3261E",
    fontFamily: "var(--font-body)",
    fontSize: 16,
    borderRadius: 10,
    controlHeight: 48,
  },
};
