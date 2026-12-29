import './globals.css';

export const metadata = {
  title: 'AC Repair New Brunswick NJ | Fast Local Service',
  description: 'Get same-day or next-day AC repair quotes from trusted local techs in New Brunswick and Middlesex County.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-gray-50">{children}</body>
    </html>
  );
}
