import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "萌爪洗护 Pet Grooming",
  description: "社区宠物洗护、修剪、护理与预约服务。",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
