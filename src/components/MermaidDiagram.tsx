import { useEffect, useRef, useState } from 'react';
import mermaid from 'mermaid';
import { AlertCircle, RefreshCw, ZoomIn, ZoomOut, Maximize2, Minimize2 } from 'lucide-react';

interface MermaidDiagramProps {
  chart: string;
  id: string;
  theme?: 'dark' | 'default';
}

mermaid.initialize({
  startOnLoad: false,
  theme: 'dark',
  securityLevel: 'loose',
  fontFamily: 'ui-sans-serif, system-ui, sans-serif',
  themeVariables: {
    darkMode: true,
    background: '#0F172A',
    primaryColor: '#3B82F6',
    primaryTextColor: '#F8FAFC',
    primaryBorderColor: '#60A5FA',
    lineColor: '#94A3B8',
    secondaryColor: '#8B5CF6',
    tertiaryColor: '#1E293B',
    clusterBkg: '#1E293B',
    clusterBorder: '#334155',
    titleColor: '#F8FAFC',
    edgeLabelBackground: '#1E293B',
  },
});

export default function MermaidDiagram({ chart, id, theme = 'dark' }: MermaidDiagramProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [svgContent, setSvgContent] = useState<string>('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [zoom, setZoom] = useState<number>(1);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);

  useEffect(() => {
    let isMounted = true;
    setLoading(true);
    setError(null);

    const uniqueId = `mermaid-${id}-${Math.random().toString(36).substring(2, 9)}`;

    mermaid
      .render(uniqueId, chart)
      .then((result) => {
        if (isMounted) {
          setSvgContent(result.svg);
          setLoading(false);
        }
      })
      .catch((err) => {
        if (isMounted) {
          console.error('Mermaid rendering error:', err);
          setError(err.message || 'Failed to render diagram');
          setLoading(false);
        }
      });

    return () => {
      isMounted = false;
    };
  }, [chart, id, theme]);

  const handleZoomIn = () => setZoom((prev) => Math.min(prev + 0.2, 2.5));
  const handleZoomOut = () => setZoom((prev) => Math.max(prev - 0.2, 0.5));
  const handleResetZoom = () => setZoom(1);

  return (
    <div className={`relative bg-slate-900 border border-slate-800 rounded-xl overflow-hidden ${isFullscreen ? 'fixed inset-4 z-50 shadow-2xl flex flex-col' : ''}`}>
      {/* Controls Bar */}
      <div className="flex items-center justify-between px-4 py-2.5 bg-slate-950/80 border-b border-slate-800 text-xs text-slate-400">
        <div className="flex items-center gap-2">
          <span className="inline-block w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          <span className="font-mono text-slate-300">Mermaid Render Engine v11</span>
        </div>
        
        <div className="flex items-center gap-1.5">
          <button
            onClick={handleZoomOut}
            className="p-1.5 rounded hover:bg-slate-800 text-slate-300 transition-colors"
            title="Zoom Out"
          >
            <ZoomOut className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={handleResetZoom}
            className="px-2 py-1 rounded hover:bg-slate-800 text-slate-300 font-mono transition-colors"
            title="Reset Scale"
          >
            {Math.round(zoom * 100)}%
          </button>
          <button
            onClick={handleZoomIn}
            className="p-1.5 rounded hover:bg-slate-800 text-slate-300 transition-colors"
            title="Zoom In"
          >
            <ZoomIn className="w-3.5 h-3.5" />
          </button>
          <div className="w-px h-4 bg-slate-800 mx-1" />
          <button
            onClick={() => setIsFullscreen(!isFullscreen)}
            className="p-1.5 rounded hover:bg-slate-800 text-slate-300 transition-colors"
            title={isFullscreen ? 'Exit Fullscreen' : 'Fullscreen'}
          >
            {isFullscreen ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
          </button>
        </div>
      </div>

      {/* Canvas Area */}
      <div className={`p-6 overflow-auto flex items-center justify-center min-h-[380px] ${isFullscreen ? 'flex-1' : ''}`}>
        {loading && (
          <div className="flex flex-col items-center gap-3 text-slate-400 py-12">
            <RefreshCw className="w-6 h-6 animate-spin text-blue-500" />
            <span className="text-sm">Rendering UML diagram...</span>
          </div>
        )}

        {error && (
          <div className="flex flex-col items-center gap-3 text-rose-400 p-6 bg-rose-950/30 border border-rose-900/50 rounded-lg max-w-lg">
            <AlertCircle className="w-8 h-8 text-rose-500" />
            <div className="text-center">
              <p className="font-semibold text-sm">Diagram Render Exception</p>
              <p className="text-xs text-rose-300 mt-1 font-mono break-all">{error}</p>
            </div>
          </div>
        )}

        {!loading && !error && (
          <div
            ref={containerRef}
            className="transition-transform duration-200 ease-out flex items-center justify-center w-full"
            style={{ transform: `scale(${zoom})`, transformOrigin: 'center center' }}
            dangerouslySetInnerHTML={{ __html: svgContent }}
          />
        )}
      </div>
    </div>
  );
}
