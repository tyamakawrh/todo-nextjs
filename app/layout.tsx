import type { Metadata } from "next";
import { TodoProvider } from "@/contexts/TodoContext";
import "./globals.css";

export const metadata: Metadata = {
  title: "TODO App - Next.js",
  description: "シンプルなタスク管理アプリ",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <body className="antialiased">
        <TodoProvider>
          {children}
        </TodoProvider>
      </body>
    </html>
  );
}
