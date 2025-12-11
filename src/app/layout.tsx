import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "MoodFlix - AI Movie Recommendations",
  description: "Get personalized movie recommendations based on your mood using AI and RAG technology",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased min-h-screen bg-white dark:bg-gray-900`}
      >
        <div className="min-h-screen flex flex-col">
          <header className="bg-gradient-to-r from-purple-600 to-indigo-600 text-white py-6 px-4 shadow-lg">
            <div className="max-w-4xl mx-auto text-center">
              <h1 className="text-3xl md:text-4xl font-bold mb-2">MoodFlix</h1>
              <p className="text-purple-100">AI-Powered Movie Recommendations Based on Your Mood</p>
            </div>
          </header>
          
          <main className="flex-grow">
            {children}
          </main>
          
          <footer className="bg-gray-800 text-gray-400 py-6 px-4 mt-12">
            <div className="max-w-4xl mx-auto text-center">
              <p>© 2025 MoodFlix - AI Movie Recommendation System</p>
              <p className="text-sm mt-2">Powered by RAG Technology and Next.js</p>
            </div>
          </footer>
        </div>
      </body>
    </html>
  );
}
