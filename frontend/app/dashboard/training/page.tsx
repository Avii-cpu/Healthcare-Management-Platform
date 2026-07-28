"use client";
import { useState, useEffect } from "react";
import { fetcher } from "@/lib/api";

export default function ModelTraining() {
  const [file, setFile] = useState<File | null>(null);
  const [region, setRegion] = useState("usa");
  const [loading, setLoading] = useState(false);
  const [regions, setRegions] = useState<string[]>([]);

  const fetchRegions = async () => {
    try {
      const res = await fetcher("/training/regions");
      if (res.trained_regions) setRegions(res.trained_regions);
    } catch {}
  };

  useEffect(() => {
    fetchRegions();
  }, []);

  const handleTrain = async () => {
    if (!file) return;
    setLoading(true);
    try {
      const formData = new FormData();
      formData.append("file", file);
      
      const res = await fetcher(`/training/train?region=${region}`, {
        method: "POST",
        body: formData
      }, true);
      alert(res.message);
      fetchRegions();
    } catch (err: any) {
      alert(err.message || "Training failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl space-y-6">
      <h2 className="text-3xl font-bold text-gray-900">Region Model Manager</h2>
      
      <div className="bg-white p-6 rounded-2xl shadow-xl space-y-8 border border-purple-50">
        <div>
          <h3 className="text-xl font-bold text-purple-900 border-b border-purple-100 pb-3 mb-6">Train New Dataset</h3>
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-semibold tracking-wide text-gray-700 mb-2">Select Region Model</label>
              <select 
                value={region} 
                onChange={(e) => setRegion(e.target.value)}
                className="block w-full border border-gray-300 rounded-lg py-3 px-4 text-gray-900 bg-gray-50 focus:bg-white focus:ring-2 focus:ring-purple-500 focus:border-purple-500 shadow-sm transition"
              >
                <option value="usa">USA Insights (model_usa)</option>
                <option value="india">India Insights (model_india)</option>
                <option value="europe">Europe Insights (model_europe)</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-semibold tracking-wide text-gray-700 mb-2">Upload Data Corpus (Text/CSV)</label>
              <div className="border border-dashed border-gray-300 p-6 rounded-lg bg-gray-50 hover:bg-purple-50 transition text-center">
                <input 
                  type="file" 
                  onChange={(e) => setFile(e.target.files?.[0] || null)}
                  className="block w-full text-sm text-gray-500 file:mr-4 file:py-2.5 file:px-6 file:rounded-full file:border-0 file:text-sm file:font-bold file:bg-purple-100 file:text-purple-700 hover:file:bg-purple-200 cursor-pointer"
                />
              </div>
            </div>
            <button 
              onClick={handleTrain} 
              disabled={loading || !file}
              className="px-8 py-3 bg-purple-600 text-white rounded-lg font-bold hover:bg-purple-700 disabled:opacity-50 transition shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
            >
              {loading ? "Training Embeddings..." : "Start Training Models"}
            </button>
          </div>
        </div>

        <div className="pt-8 border-t border-gray-200 bg-gray-50 p-6 rounded-xl">
          <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
            <svg className="w-6 h-6 text-green-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
            Active Trained Models
          </h3>
          {regions.length === 0 ? (
            <p className="text-gray-500 italic">No region knowledge models trained yet.</p>
          ) : (
            <div className="flex flex-wrap gap-3">
              {regions.map((r, i) => (
                <span key={i} className="px-5 py-2.5 bg-white border border-purple-200 text-purple-800 rounded-full font-bold shadow flex items-center shadow-sm">
                  <span className="w-2 h-2 rounded-full bg-green-400 mr-2"></span>
                  model_{r}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
