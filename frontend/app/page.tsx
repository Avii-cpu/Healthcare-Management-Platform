import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-blue-100 flex flex-col items-center justify-center p-4">
      <div className="max-w-4xl text-center space-y-8 bg-white p-12 rounded-2xl shadow-xl border border-blue-100">
        <div className="inline-block p-4 rounded-full bg-blue-100 mb-4">
          <svg className="w-12 h-12 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
          </svg>
        </div>
        <h1 className="text-5xl font-extrabold text-blue-900 tracking-tight leading-tight">
          AI Healthcare <br/> NLP Assistant
        </h1>
        <p className="text-xl text-blue-700 max-w-2xl mx-auto">
          Empowering medical professionals with AI-driven text mining, intelligent prescription OCR, and empathetic patient interactions.
        </p>
        <div className="flex justify-center space-x-4 pt-8">
          <Link href="/login" className="px-8 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-1">
            Login to Dashboard
          </Link>
          <Link href="/register" className="px-8 py-3 bg-white text-blue-600 border border-blue-200 rounded-lg font-semibold hover:bg-blue-50 transition-all shadow hover:shadow-md transform hover:-translate-y-1">
            Register Account
          </Link>
        </div>
      </div>
    </div>
  );
}
