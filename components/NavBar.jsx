import Link from "next/link";
import { useState } from "react";
import { useSession, signIn, signOut } from "next-auth/react";

export default function NavBar() {
  const [open, setOpen] = useState(false);
  const { data: session } = useSession();

  return (
    <nav className="bg-white border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="text-xl font-bold text-gray-900">
            MyApp
          </Link>
          <button
            className="sm:hidden p-2 rounded-md text-gray-600 hover:bg-gray-100"
            onClick={() => setOpen(!open)}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {open ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
          <div className="hidden sm:flex items-center gap-6">
            <Link href="/" className="text-gray-600 hover:text-gray-900">
              Home
            </Link>
            <Link href="/products" className="text-gray-600 hover:text-gray-900">
              Products
            </Link>
            {session ? (
              <div className="flex items-center gap-3">
                <span className="text-sm text-gray-500">{session.user.name}</span>
                <button onClick={() => signOut()} className="text-sm text-red-600 hover:text-red-800">
                  Sign Out
                </button>
              </div>
            ) : (
              <button onClick={() => signIn()} className="text-sm text-blue-600 hover:text-blue-800">
                Sign In
              </button>
            )}
          </div>
        </div>
        {open && (
          <div className="sm:hidden pb-4 flex flex-col gap-2">
            <Link href="/" className="text-gray-600 hover:text-gray-900 px-2 py-1" onClick={() => setOpen(false)}>
              Home
            </Link>
            <Link href="/products" className="text-gray-600 hover:text-gray-900 px-2 py-1" onClick={() => setOpen(false)}>
              Products
            </Link>
            {session ? (
              <button onClick={() => signOut()} className="text-left text-red-600 px-2 py-1">
                Sign Out ({session.user.name})
              </button>
            ) : (
              <button onClick={() => signIn()} className="text-left text-blue-600 px-2 py-1">
                Sign In
              </button>
            )}
          </div>
        )}
      </div>
    </nav>
  );
}
