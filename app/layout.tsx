import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Mehedee Hasan | Senior Software Engineer',
  description: 'Senior Software Engineer specializing in .NET Core, ASP.NET MVC, and full-stack development. Building scalable enterprise solutions with 4+ years of experience.',
  keywords: ['Software Engineer', '.NET Developer', 'Full Stack Developer', 'React', 'ASP.NET', 'Mehedee Hasan'],
  authors: [{ name: 'Mehedee Hasan' }],
  openGraph: {
    title: 'Mehedee Hasan | Senior Software Engineer',
    description: 'Senior Software Engineer specializing in .NET Core and full-stack development',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body>{children}</body>
    </html>
  )
}
