import { useEffect, useRef, useState } from 'react';
import mermaid from 'mermaid';

export default function MermaidChart({ chart }) {
  const ref = useRef(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    // Initialize inside useEffect to ensure it only runs on client
    mermaid.initialize({
      startOnLoad: false,
      theme: 'base',
      fontFamily: '"Archivo Variable", system-ui, sans-serif',
      securityLevel: 'strict',
      themeVariables: {
        primaryColor: '#18234A',
        primaryTextColor: '#EAEEFB',
        primaryBorderColor: '#8CA5FF',
        lineColor: '#8CA5FF',
        secondaryColor: '#101833',
        tertiaryColor: '#101833',
        textColor: '#EAEEFB',
        edgeLabelBackground: '#101833',
        fontSize: '15px',
      },
    });

    if (ref.current && chart) {
      const renderChart = async () => {
        try {
          // Generate a unique ID
          const id = `mermaid-${Math.random().toString(36).slice(2, 11)}`;
          const { svg } = await mermaid.render(id, chart);
          if (ref.current) {
            ref.current.innerHTML = svg;
          }
        } catch (err) {
          console.error("Mermaid parsing error:", err);
          setError("Failed to render flowchart.");
        }
      };
      renderChart();
    }
  }, [chart]);

  if (error) {
    return (
      <div role="alert" className="my-10 border-l-4 border-accent bg-card p-4 text-sm font-semibold">
        {error}
      </div>
    );
  }

  return (
    <figure className="my-12 md:-mx-6">
      <div
        ref={ref}
        role="img"
        aria-label="Flowchart diagram"
        className="custom-scrollbar flex min-h-[100px] justify-center overflow-x-auto border border-line bg-card rounded-xl p-6 md:p-10"
      />
    </figure>
  );
}
