"use client";
import { useEffect } from "react";
import { useRouter, usePathname } from "next/navigation";
import Link from "next/link";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (!localStorage.getItem("token")) {
      router.push("/login");
    }
  }, [router]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    router.push("/login");
  };

  const navItems = [
    { name: "Overview", path: "/dashboard" },
    { name: "Text Analysis", path: "/dashboard/text-analysis" },
    { name: "Prescription OCR", path: "/dashboard/ocr" },
    { name: "Mental Health Chat", path: "/dashboard/chat" },
    { name: "Model Training", path: "/dashboard/training" }
  ];

  return (
    <div className="flex h-screen bg-gray-50">
      <aside className="w-64 bg-blue-900 text-white flex flex-col shadow-xl">
        <div className="p-6 text-2xl font-bold border-b border-blue-800 tracking-wide">
          Med AI
        </div>
        <nav className="flex-1 p-4 space-y-2">
          {navItems.map((item) => {
            const isActive = pathname === item.path;
            return (
              <Link 
                key={item.path} 
                href={item.path} 
                className={`block p-3 rounded-lg transition-colors ${isActive ? 'bg-blue-700 font-semibold' : 'hover:bg-blue-800 text-blue-100'}`}
              >
                {item.name}
              </Link>
            )
          })}
        </nav>
        <div className="p-4 border-t border-blue-800">
          <button onClick={handleLogout} className="w-full text-left p-3 rounded-lg hover:bg-blue-800 text-red-200 transition-colors">
            Logout
          </button>
        </div>
      </aside>
      
      <main className="flex-1 overflow-y-auto p-8 text-gray-800 bg-gray-50">
        {children}
      </main>
    </div>
  );
}
