import type { Metadata } from "next";
import "./globals.css";
import Sidebar from "@/components/layout/Sidebar";
import Header from "@/components/layout/Header";

export const metadata: Metadata = {
  title: "Realtime SaaS Dashboard",
  description: "Realtime kanban dashboard with optimistic UI",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang='en'>
      <body className={`flex h-screen`}>
        <Sidebar />
        <div className='flex flex-col flex-1'>
          <Header />
          <main className='flex-1 p-6'>{children}</main>
        </div>
      </body>
    </html>
  );
}
