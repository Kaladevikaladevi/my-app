import "./globals.css";


export const metadata = {
  title: "Next.js Landing Page",
  description: "Modern landing page built with Next.js and Tailwind CSS",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="flex flex-col min-h-screen bg-gray-50 text-gray-800">

        {/* HEADER */}
        <header className="bg-gray-900 text-white shadow-md">
          <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4">
            
            {/* Logo */}
            <h1 className="text-2xl font-bold tracking-wide cursor-pointer">
             PromptLab
            </h1>

            {/* Desktop Nav */}
            <nav className="hidden md:flex space-x-8 text-lg">
              <a href="#" className="hover:text-gray-300 transition duration-300">Home</a>
              <a href="#" className="hover:text-gray-300 transition duration-300">About</a>
              <a href="#" className="hover:text-gray-300 transition duration-300">Contact</a>
            </nav> 

          </div>
        </header>

        {/* MAIN CONTENT */}
        <main className="flex-grow">
          {children}
        </main>

        {/* FOOTER */}
        <footer className="bg-gray-200 text-center py-4 mt-auto">
          <p className="text-sm text-gray-700">
            © 2026 Kaladevi N S | Built with Next.js
          </p>
        </footer>

      </body>
    </html>
  );
}