import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Header } from "@/components/Header";
import "./styles.css";
import "./print.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap"
});

export const metadata: Metadata = {
  title: "권태형 | Java/Spring 업무 시스템 개발자",
  description: "약 2년 11개월의 개발 경력을 가진 웹 개발자 권태형의 포트폴리오입니다. Java/Spring 기반 업무 시스템 개발 경험과 문제 해결 사례를 소개합니다."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ko" data-scroll-behavior="smooth">
      <body className={inter.className}>
        <Header />
        {children}
      </body>
    </html>
  );
}
