import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "BookNest",
  description: "Your Favorite Online Bookstore",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-amber-50 text-gray-900">
        {/* Header */}
        <header className="p-6 bg-gradient-to-r from-amber-800 to-amber-600 text-white flex justify-between items-center shadow-lg">
          <h1 className="text-2xl font-bold">📚 BookNest</h1>
          <nav className="space-x-6 font-medium">
            <a href="/" className="hover:text-yellow-300">Home</a>
            <a href="/about" className="hover:text-yellow-300">About</a>
            <a href="/contact" className="hover:text-yellow-300">Contact</a>
          </nav>
        </header>

        {/* Main */}
        <main className="p-8">{children}</main>

        {/* Footer */}
        <footer className="p-4 bg-amber-800 text-center text-white mt-8">
          © 2025 BookNest | Read. Learn. Grow.
        </footer>
      </body>
    </html>
  );
}
