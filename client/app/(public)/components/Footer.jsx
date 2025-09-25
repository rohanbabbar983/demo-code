"use client"
import Link from 'next/link';

const quickLinks = [
  { href: '/', label: 'Home' },
  { href: '/post/news', label: 'News' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
];

export default function Footer() {
  return (
    <footer className="bg-neutral-900 text-neutral-800 border-t border-white dark:text-neutral-200 pt-12 pb-6">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 mb-10">
          {/* About */}
          <div>
            <h4 className="text-lg font-semibold mb-3">About Us</h4>
            <p className="text-sm text-neutral-600 dark:text-neutral-400">
              We are a team of chartered accountants providing reliable services in tax, compliance, company registration and financial consulting. Read our blog for updates & insights.
            </p>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-lg font-semibold mb-3">Contact</h4>
            <ul className="text-sm space-y-2">
              <li>
                <span className="font-medium">Email:</span>{' '}
                <a href="mailto:info@yourfirm.com" className="hover:underline">
                  info@yourfirm.com
                </a>
              </li>
              <li>
                <span className="font-medium">Phone:</span>{' '}
                <a href="tel:+919999999999" className="hover:underline">
                  +91 99999 99999
                </a>
              </li>
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-3">Quick Links</h4>
            <ul className="text-sm space-y-2">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="hover:underline text-neutral-700 dark:text-neutral-300"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-lg font-semibold mb-3">Subscribe to Our Newsletter</h4>
            <p className="text-sm text-neutral-600 dark:text-neutral-400 mb-3">
              Get the latest tax & compliance insights directly to your inbox.
            </p>
            <form
              onSubmit={(e) => e.preventDefault()}
              className="flex flex-col sm:flex-row items-start sm:items-center gap-2"
            >
              <input
                type="email"
                placeholder="Your email"
                className="w-full px-3 py-2 rounded-md border border-gray-300 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <button
                type="submit"
                className="px-4 py-2 bg-blue-600 text-white rounded-md text-sm hover:bg-blue-700 transition"
              >
                Subscribe
              </button>
            </form>
            <p className="mt-2 text-xs text-neutral-500 dark:text-neutral-400">
              We respect your privacy. No spam ever.
            </p>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-neutral-300 dark:border-neutral-700 pt-6 text-center text-sm text-neutral-500 dark:text-neutral-400">
          © {2025} Your CA Firm. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
