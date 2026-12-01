import { useState } from 'react';
import { FileText, ArrowLeft, Download } from 'lucide-react';
import { LandingPage } from './components/LandingPage';
import { StrategyBriefView } from './components/StrategyBriefView';
import { generateStandaloneLandingPageHtml } from './utils/singleFileHtmlGenerator';

interface TrackedEvent {
  time: string;
  event: string;
  detail: string;
}

export function App() {
  const [view, setView] = useState<'landing' | 'brief'>('landing');
  const [trackedEvents, setTrackedEvents] = useState<TrackedEvent[]>([]);

  const handleTrackEvent = (eventName: string, detail: string) => {
    const now = new Date();
    const time = now.toLocaleTimeString('en-GB', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    });
    setTrackedEvents((prev) => [{ time, event: eventName, detail }, ...prev].slice(0, 20));
  };

  const handleDownloadHtml = () => {
    const htmlContent = generateStandaloneLandingPageHtml();
    const blob = new Blob([htmlContent], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'handyman-designer-london.html';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    handleTrackEvent('export_html', 'Downloaded handyman-designer-london.html');
  };

  if (view === 'brief') {
    return (
      <div className="min-h-screen bg-[#F8F6F2]">
        <div className="sticky top-0 z-40 bg-[#121110] text-white border-b border-white/10 px-4 py-3">
          <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => setView('landing')}
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-white/10 hover:bg-white/20 text-xs sm:text-sm font-semibold transition cursor-pointer"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to Landing Page
            </button>
            <button
              type="button"
              onClick={handleDownloadHtml}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#9A431E] hover:bg-[#7D3516] text-xs sm:text-sm font-semibold transition cursor-pointer"
            >
              <Download className="h-4 w-4" />
              Export Single-File .HTML
            </button>
          </div>
        </div>
        <StrategyBriefView onDownloadHtml={handleDownloadHtml} trackedEvents={trackedEvents} />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F8F6F2]">
      <LandingPage onTrackEvent={handleTrackEvent} />

      {/* Discreet Strategist / Export Switcher */}
      <div className="fixed bottom-20 md:bottom-4 left-4 z-40 flex items-center gap-2">
        <button
          type="button"
          onClick={() => setView('brief')}
          className="inline-flex items-center gap-1.5 px-3 py-2 rounded-full bg-[#181715]/90 hover:bg-[#181715] text-white text-xs font-semibold shadow-lg backdrop-blur cursor-pointer transition"
        >
          <FileText className="h-3.5 w-3.5 text-amber-300" />
          Audit &amp; Deliverables
        </button>
        <button
          type="button"
          onClick={handleDownloadHtml}
          className="hidden sm:inline-flex items-center gap-1.5 px-3 py-2 rounded-full bg-white/95 hover:bg-white text-[#181715] border border-[#DDD7CD] text-xs font-semibold shadow-lg backdrop-blur cursor-pointer transition"
        >
          <Download className="h-3.5 w-3.5 text-[#9A431E]" />
          Export .HTML
        </button>
      </div>
    </div>
  );
}

export default App;
