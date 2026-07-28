"use client";
import { useState } from "react";
import { fetcher } from "@/lib/api";

export default function TextAnalysis() {
  const [text, setText] = useState("");
  const [result, setResult] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const handleAnalyze = async () => {
    setLoading(true);
    try {
      const res = await fetcher("/nlp/extract", {
        method: "POST",
        body: JSON.stringify({ raw_text: text })
      });
      setResult(res);
    } catch (err: any) {
      alert(err.message || "Analysis failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl space-y-6">
      <h2 className="text-3xl font-bold text-gray-900">Text Mining (Clinical Input)</h2>
      <div className="bg-white p-6 rounded-xl shadow space-y-4">
        <label className="block text-sm font-medium text-gray-700">Enter Patient Symptoms</label>
        <textarea 
          rows={4} 
          className="w-full border border-gray-300 rounded-lg p-3 text-black focus:ring-blue-500 focus:border-blue-500 shadow-inner"
          placeholder="e.g. I have fever and headache for 2 days"
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <button 
          onClick={handleAnalyze} 
          disabled={loading || !text}
          className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 transition transform hover:-translate-y-0.5"
        >
          {loading ? "Analyzing..." : "Extract Entities"}
        </button>
      </div>
      
      {result && (
        <div className="bg-white p-6 rounded-xl shadow space-y-4">
          <h3 className="text-xl font-bold text-gray-900 border-b pb-2">Extracted Information</h3>
          <div className="grid grid-cols-2 gap-6 bg-gray-50 p-4 rounded-lg">
            <div>
              <p className="text-sm text-gray-500 uppercase tracking-wider font-semibold">Symptoms</p>
              <p className="text-xl font-semibold text-red-600 mt-1">{result.extracted_symptoms || "None"}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500 uppercase tracking-wider font-semibold">Diseases</p>
              <p className="text-xl font-semibold text-orange-600 mt-1">{result.extracted_diseases || "None"}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500 uppercase tracking-wider font-semibold">Duration</p>
              <p className="text-xl font-semibold text-blue-600 mt-1">{result.duration || "None"}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
