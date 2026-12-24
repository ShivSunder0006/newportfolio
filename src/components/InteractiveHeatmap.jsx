import { useState, useRef } from 'react';
import data from '../data/attention.json';

const { words, matrix } = data;
const HERE = { i: words.indexOf('it'), j: words.indexOf('animal') };

// A word-by-word attention grid. One tab stop, arrow keys move between cells; mouse hover or tap also select.
export default function InteractiveHeatmap() {
  const [cell, setCell] = useState(HERE);
  const cells = useRef({});
  const n = words.length;

  const move = (e, i, j) => {
    const d = { ArrowUp: [-1, 0], ArrowDown: [1, 0], ArrowLeft: [0, -1], ArrowRight: [0, 1] }[e.key];
    if (!d) return;
    e.preventDefault();
    const ni = Math.min(n - 1, Math.max(0, i + d[0]));
    const nj = Math.min(n - 1, Math.max(0, j + d[1]));
    setCell({ i: ni, j: nj });
    cells.current[`${ni}-${nj}`]?.focus();
  };

  const max = Math.max(...matrix.flat());
  const weight = matrix[cell.i][cell.j];

  return (
    <figure className="my-12 rounded-xl border border-line bg-card p-6 md:-mx-6 md:p-10">
      <figcaption className="mb-8">
        <p className="h3 text-xl">Interactive Attention Map</p>
        <p className="mt-2 max-w-2xl text-sm text-muted">
          {data.caption} Select a cell (hover, tap, or use the arrow keys) to read the weight each word on the row gives the word on the column.
        </p>
      </figcaption>

      <div className="custom-scrollbar overflow-x-auto pb-3">
        <div role="grid" aria-label="Attention weights between words" className="mx-auto w-max">
          <div role="row" className="flex">
            <div className="w-20 shrink-0" />
            {words.map((w, j) => (
              <div
                key={j}
                role="columnheader"
                className={`flex h-20 w-10 items-end justify-center pb-1 text-xs [writing-mode:vertical-rl] rotate-180 ${cell.j === j ? 'font-bold text-accent' : 'text-muted'}`}
              >
                {w}
              </div>
            ))}
          </div>
          {words.map((w, i) => (
            <div role="row" key={i} className="flex">
              <div role="rowheader" className={`w-20 shrink-0 truncate pr-3 text-right text-xs leading-10 ${cell.i === i ? 'font-bold text-accent' : 'text-muted'}`}>{w}</div>
              {words.map((_, j) => {
                const v = matrix[i][j];
                const on = cell.i === i && cell.j === j;
                return (
                  <button
                    key={j}
                    type="button"
                    role="gridcell"
                    ref={(el) => { cells.current[`${i}-${j}`] = el; }}
                    tabIndex={on ? 0 : -1}
                    aria-label={`${w} attends to ${words[j]}: ${v.toFixed(3)}`}
                    onPointerEnter={(e) => { if (e.pointerType === 'mouse') setCell({ i, j }); }}
                    onClick={() => setCell({ i, j })}
                    onFocus={() => setCell({ i, j })}
                    onKeyDown={(e) => move(e, i, j)}
                    className={`h-10 w-10 cursor-crosshair border border-base ${on ? 'outline outline-2 -outline-offset-2 outline-white' : ''}`}
                    style={{ backgroundColor: `rgba(108, 140, 255, ${Math.min(1, v / max)})` }}
                  />
                );
              })}
            </div>
          ))}
        </div>
      </div>

      <p aria-live="polite" className="mt-6 border-t border-line pt-4 text-base">
        <span className="font-bold">{words[cell.i]}</span> attends to <span className="font-bold">{words[cell.j]}</span>
        <span className="ml-3 font-mono text-accent">{weight.toFixed(3)}</span>
      </p>
      <div className="mt-4 flex max-w-sm items-center gap-3 text-xs font-semibold uppercase tracking-widest text-muted" aria-hidden="true">
        Low <span className="h-2 flex-1" style={{ background: 'linear-gradient(to right, rgba(108,140,255,0.05), rgb(108,140,255))' }} /> High
      </div>
    </figure>
  );
}
