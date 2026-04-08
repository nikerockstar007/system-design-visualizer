import { useEffect, useMemo, useRef, useState } from "react";
import { toPng } from "html-to-image";
import DiagramCanvas from "./components/DiagramCanvas";
import SplashScreen from "./components/SplashScreen";
import { generateDesign } from "./lib/api";
import {
  deleteSavedDesign,
  fetchSavedDesigns,
  saveDesignToDb,
} from "./lib/designHistory";

const examplePrompts = [
  "Design Uber",
  "Design Netflix",
  "Design WhatsApp",
  "Design YouTube",
];

export default function App() {
  const [showSplash, setShowSplash] = useState(true);
  const [prompt, setPrompt] = useState("Design Uber");
  const [design, setDesign] = useState(null);
  const [loading, setLoading] = useState(false);
  const [historyLoading, setHistoryLoading] = useState(true);
  const [savedDesigns, setSavedDesigns] = useState([]);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [historySearch, setHistorySearch] = useState("");

  const canvasExportRef = useRef(null);

  useEffect(() => {
    loadSavedDesigns();
  }, []);

  const loadSavedDesigns = async () => {
    try {
      setHistoryLoading(true);
      const data = await fetchSavedDesigns();
      setSavedDesigns(data || []);
    } catch (err) {
      console.error("Load history error:", err);
    } finally {
      setHistoryLoading(false);
    }
  };

  const handleGenerate = async () => {
    try {
      setLoading(true);
      setError("");
      setMessage("");

      const data = await generateDesign(prompt);
      setDesign(data.design);

      await saveDesignToDb(prompt, data.design);
      await loadSavedDesigns();

      setMessage("Design generated and saved successfully.");
    } catch (err) {
      console.error("Frontend generate error:", err);
      setError(err.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  const handleLoadSaved = (saved) => {
    setPrompt(saved.prompt);
    setDesign(saved.design_json);
    setMessage("");
    setError("");
  };

  const handleDeleteSaved = async (id) => {
    try {
      setError("");
      setMessage("");
      await deleteSavedDesign(id);
      await loadSavedDesigns();
      setMessage("Saved design deleted successfully.");
    } catch (err) {
      console.error("Delete design error:", err);
      setError(err.message || "Failed to delete design.");
    }
  };

  const handleExportPng = async () => {
    try {
      setError("");
      setMessage("");

      if (!canvasExportRef.current) return;

      const dataUrl = await toPng(canvasExportRef.current, {
        cacheBust: true,
        backgroundColor: "#020617",
      });

      const link = document.createElement("a");
      link.download = `${design?.title || "system-design"}.png`;
      link.href = dataUrl;
      link.click();

      setMessage("Diagram exported successfully.");
    } catch (err) {
      console.error("Export error:", err);
      setError("Failed to export diagram.");
    }
  };

  const dismissSplash = () => {
    setShowSplash(false);
  };

  const filteredSavedDesigns = useMemo(() => {
    const query = historySearch.trim().toLowerCase();
    if (!query) return savedDesigns;

    return savedDesigns.filter((item) => {
      return (
        item.title?.toLowerCase().includes(query) ||
        item.prompt?.toLowerCase().includes(query)
      );
    });
  }, [savedDesigns, historySearch]);

  return (
    <>
      {showSplash ? (
        <SplashScreen onStart={dismissSplash} onSkip={dismissSplash} />
      ) : null}

      <div className="min-h-screen bg-slate-950 text-white">
        <header className="border-b border-slate-800/80 bg-slate-900/70 backdrop-blur">
          <div className="mx-auto max-w-7xl px-6 py-6">
            <p className="text-sm uppercase tracking-[0.2em] text-cyan-400">
              AI-Powered Architecture Builder
            </p>

            <div className="mt-3 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <div>
                <h1 className="text-4xl font-bold tracking-tight">
                  System Design Visualizer
                </h1>
                <p className="mt-3 max-w-3xl text-slate-300">
                  Generate interactive system design diagrams from prompts like
                  “Design Uber” or “Design Netflix”, with architecture insights,
                  assumptions, and tradeoffs.
                </p>
              </div>

              <button
                onClick={() => setShowSplash(true)}
                className="rounded-full border border-slate-700 px-4 py-2 text-sm text-slate-300 transition hover:border-red-400 hover:text-white"
              >
                Replay Intro
              </button>
            </div>
          </div>
        </header>

        <main className="mx-auto grid max-w-7xl gap-6 px-6 py-6 lg:grid-cols-[320px_390px_minmax(0,1fr)]">
          <aside className="rounded-3xl border border-slate-800 bg-slate-900/95 p-5 shadow-[0_20px_80px_rgba(0,0,0,0.35)]">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold text-white">Saved Designs</h2>
              <span className="rounded-full bg-slate-800 px-2.5 py-1 text-[11px] text-slate-300">
                {savedDesigns.length}
              </span>
            </div>

            <input
              value={historySearch}
              onChange={(e) => setHistorySearch(e.target.value)}
              placeholder="Search saved designs"
              className="mt-4 w-full rounded-2xl border border-slate-700 bg-slate-950 px-4 py-2.5 text-sm text-white outline-none placeholder:text-slate-500"
            />

            {historyLoading ? (
              <p className="mt-4 text-sm text-slate-400">Loading history...</p>
            ) : filteredSavedDesigns.length === 0 ? (
              <p className="mt-4 text-sm text-slate-400">
                No saved designs found.
              </p>
            ) : (
              <div className="mt-4 space-y-3">
                {filteredSavedDesigns.map((item) => (
                  <div
                    key={item.id}
                    className="rounded-2xl border border-slate-800 bg-slate-950 p-4 transition hover:border-cyan-500/40 hover:bg-slate-900"
                  >
                    <button
                      onClick={() => handleLoadSaved(item)}
                      className="w-full text-left"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <p className="font-medium text-cyan-300">{item.title}</p>
                        <span className="rounded-full bg-slate-800 px-2 py-1 text-[10px] text-slate-300">
                          Saved
                        </span>
                      </div>

                      <p className="mt-2 line-clamp-2 text-xs text-slate-400">
                        {item.prompt}
                      </p>

                      <p className="mt-3 text-[11px] text-slate-500">
                        {new Date(item.created_at).toLocaleString()}
                      </p>
                    </button>

                    <button
                      onClick={() => handleDeleteSaved(item.id)}
                      className="mt-3 rounded-full border border-red-500/30 px-3 py-1 text-[11px] text-red-300 transition hover:bg-red-500/10"
                    >
                      Delete
                    </button>
                  </div>
                ))}
              </div>
            )}
          </aside>

          <aside className="rounded-3xl border border-slate-800 bg-slate-900/95 p-5 shadow-[0_20px_80px_rgba(0,0,0,0.35)]">
            <div className="mb-2 flex items-center justify-between">
              <label className="block text-sm font-medium text-slate-300">
                System Prompt
              </label>
              <span className="rounded-full bg-slate-800 px-2.5 py-1 text-[11px] text-slate-300">
                AI Input
              </span>
            </div>

            <textarea
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              className="min-h-[190px] w-full rounded-2xl border border-slate-700 bg-slate-950 p-4 text-sm text-white outline-none transition placeholder:text-slate-500 focus:border-cyan-500/50"
              placeholder="Try: Design Uber"
            />

            <p className="mt-3 text-xs leading-5 text-slate-500">
              Describe the system you want to visualize. The model will generate
              components, connections, assumptions, and design tradeoffs.
            </p>

            <button
              onClick={handleGenerate}
              disabled={loading}
              className="mt-4 w-full rounded-2xl bg-cyan-500 px-4 py-3 font-semibold text-slate-950 transition duration-200 hover:scale-[1.01] hover:bg-cyan-400 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? "Generating..." : "Generate Design"}
            </button>

            {message && (
              <div className="mt-4 rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-3 text-sm text-emerald-200">
                {message}
              </div>
            )}

            {error && (
              <div className="mt-4 rounded-2xl border border-red-500/30 bg-red-500/10 p-3 text-sm text-red-200">
                {error}
              </div>
            )}

            <div className="mt-6">
              <p className="text-sm font-medium text-slate-300">Example prompts</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {examplePrompts.map((item) => (
                  <button
                    key={item}
                    onClick={() => setPrompt(item)}
                    className="rounded-full border border-slate-700 px-3 py-1.5 text-sm text-slate-300 transition hover:border-cyan-400 hover:text-cyan-300"
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-8 rounded-2xl border border-slate-800 bg-slate-950 p-4">
              <h3 className="text-lg font-semibold text-white">Design Summary</h3>

              {!design ? (
                <div className="mt-4 rounded-2xl border border-dashed border-slate-700 bg-slate-950 p-4">
                  <p className="text-sm text-slate-400">
                    Start with a prompt to generate your first architecture.
                  </p>
                </div>
              ) : (
                <div className="mt-4 space-y-5 text-sm text-slate-300">
                  <div>
                    <p className="font-medium text-cyan-300">Title</p>
                    <p className="mt-2">{design.title}</p>
                  </div>

                  <div>
                    <p className="font-medium text-cyan-300">Assumptions</p>
                    <ul className="mt-2 space-y-1">
                      {design.assumptions?.map((item, index) => (
                        <li key={index}>• {item}</li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <p className="font-medium text-cyan-300">Tradeoffs</p>
                    <ul className="mt-2 space-y-1">
                      {design.tradeoffs?.map((item, index) => (
                        <li key={index}>• {item}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}
            </div>
          </aside>

          <section className="rounded-3xl border border-slate-800 bg-slate-900/95 p-5 shadow-[0_20px_80px_rgba(0,0,0,0.35)]">
            <div className="mb-4 flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-semibold">Architecture Canvas</h2>
                <p className="text-sm text-slate-400">
                  Backend-powered diagram rendering with AI-generated structure.
                </p>
              </div>

              <div className="flex items-center gap-3">
                <span className="rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3 py-1 text-xs text-cyan-200">
                  Live Diagram
                </span>

                <button
                  onClick={handleExportPng}
                  disabled={!design}
                  className="rounded-full border border-slate-700 px-4 py-2 text-xs text-slate-300 transition hover:border-cyan-400 hover:text-white disabled:cursor-not-allowed disabled:opacity-50"
                >
                  Export PNG
                </button>
              </div>
            </div>

            {design?.title ? (
              <div className="mb-4 rounded-2xl border border-cyan-500/30 bg-cyan-500/10 px-4 py-3 text-sm text-cyan-200">
                Current Design: {design.title}
              </div>
            ) : (
              <div className="mb-4 rounded-2xl border border-dashed border-slate-700 bg-slate-950 px-4 py-3 text-sm text-slate-400">
                Generate a design to populate the architecture canvas.
              </div>
            )}

            <div ref={canvasExportRef}>
              <DiagramCanvas design={design} />
            </div>
          </section>
        </main>
      </div>
    </>
  );
}