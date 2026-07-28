"use client";
import { useState } from "react";
import { fetcher } from "@/lib/api";

export default function PrescriptionOCR() {
  const [file, setFile] = useState<File | null>(null);
  const [result, setResult] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const handleUpload = async () => {
    if (!file) return;
    setLoading(true);
    try {
      const formData = new FormData();
      formData.append("file", file);
      
      const res = await fetcher("/ocr/upload", {
        method: "POST",
        body: formData
      }, true);
      setResult(res);
    } catch (err: any) {
      alert(err.message || "Upload failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl space-y-6">
      <h2 className="text-3xl font-bold text-gray-900">Prescription Upload & OCR</h2>
      <div className="bg-white p-6 rounded-xl shadow space-y-4 border border-green-50">
        <label className="block text-sm font-medium text-gray-700">Upload Prescription Image</label>
        <div className="border border-dashed border-gray-300 p-8 rounded-lg text-center bg-gray-50 hover:bg-gray-100 transition duration-150">
          <input 
            type="file" 
            accept="image/*"
            onChange={(e) => setFile(e.target.files?.[0] || null)}
            className="block w-full text-sm text-gray-700 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-green-100 file:text-green-700 hover:file:bg-green-200 cursor-pointer"
          />
        </div>
        <button 
          onClick={handleUpload} 
          disabled={loading || !file}
          className="mt-4 px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:opacity-50 transition shadow font-medium"
        >
          {loading ? "Processing OCR..." : "Extract Data"}
        </button>
      </div>

      {result && (
        <div className="bg-white p-6 rounded-xl shadow space-y-4 animate-fade-in border border-green-50">
          <h3 className="text-xl font-bold text-gray-900 border-b border-gray-200 pb-2">Extracted Information</h3>
          <div className="grid grid-cols-2 gap-6 bg-green-50 p-6 rounded-lg shadow-inner">
            <div className="bg-white p-4 rounded-lg shadow-sm">
              <p className="text-xs text-green-500 uppercase tracking-wider font-bold">Doctor Name</p>
              <p className="text-lg font-semibold text-gray-900 mt-1">{result.doctor_name || "Unknown"}</p>
            </div>
            <div className="bg-white p-4 rounded-lg shadow-sm">
              <p className="text-xs text-green-500 uppercase tracking-wider font-bold">Diagnosis</p>
              <p className="text-lg font-bold text-red-600 mt-1">{result.diagnosis || "Unknown"}</p>
            </div>
            <div className="col-span-2 bg-white p-4 rounded-lg shadow-sm">
              <p className="text-xs text-green-500 uppercase tracking-wider font-bold">Medicines</p>
              <p className="text-xl font-medium text-blue-800 mt-2">{result.medicines || "None"}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
