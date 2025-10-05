import './globals.css'

export const metadata = {
  title: 'Noshaba Afreen | Portfolio',
  description: 'Personal portfolio built with Next.js 15 and Tailwind CSS',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-gray-50 text-gray-800">
        <nav className="flex justify-between items-center px-6 py-4 bg-white shadow-md">
          <h1 className="text-2xl font-bold text-indigo-600">Noshaba Afreen</h1>
          <div className="space-x-4">
            <a href="/" className="hover:text-indigo-600">Home</a>
            <a href="/about" className="hover:text-indigo-600">About</a>
            <a href="/projects" className="hover:text-indigo-600">Projects</a>
            <a href="/contact" className="hover:text-indigo-600">Contact</a>
          </div>
        </nav>
        <main className="max-w-4xl mx-auto p-6">{children}</main>
        <footer className="text-center py-6 text-gray-500">
          © {new Date().getFullYear()} Noshaba Afreen
        </footer>
      </body>
    </html>
  )
}
