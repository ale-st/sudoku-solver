import React, { useEffect, useMemo, useState } from 'react';

interface SudokuGraphProps {
  board: number[];
  initialIndices: Set<number>;
  selectedIndex: number | null;
  backtrackingIndex: number | null;
  invalidIndices: Set<number>;
  onCellClick: (index: number) => void;
  isGridMode?: boolean;
  highlightAllNodes?: boolean;
  highlightAllEdges?: boolean;
}

export const SudokuGraph: React.FC<SudokuGraphProps> = ({
  board,
  initialIndices,
  selectedIndex,
  backtrackingIndex,
  invalidIndices,
  onCellClick,
  isGridMode = false,
  highlightAllNodes = false,
  highlightAllEdges = false,
}) => {
  const size = 600;
  // Increased padding to prevent clipping during zoom
  const padding = 50;
  const cellSize = (size - padding * 2) / 8;

  const [internalGridMode, setInternalGridMode] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setInternalGridMode(isGridMode);
    }, 1500);
    return () => clearTimeout(timer);
  }, [isGridMode]);

  const nodes = useMemo(() => {
    return Array.from({ length: 81 }, (_, i) => {
      const row = Math.floor(i / 9);
      const col = i % 9;
      return {
        id: i,
        x: padding + col * cellSize,
        y: padding + row * cellSize,
        row,
        col,
        block: Math.floor(row / 3) * 3 + Math.floor(col / 3),
      };
    });
  }, [cellSize, padding]);

  const blockLines = useMemo(() => {
    const lines = [];
    const step = cellSize * 3;
    for (let i = 0; i <= 3; i++) {
      lines.push({
        x1: padding + i * step - cellSize / 2,
        y1: padding - cellSize / 2,
        x2: padding + i * step - cellSize / 2,
        y2: padding + 8 * cellSize + cellSize / 2,
      });
      lines.push({
        x1: padding - cellSize / 2,
        y1: padding + i * step - cellSize / 2,
        x2: padding + 8 * cellSize + cellSize / 2,
        y2: padding + i * step - cellSize / 2,
      });
    }
    return lines;
  }, [cellSize, padding]);

  const edges = useMemo(() => {
    const e: { x1: number; y1: number; x2: number; y2: number; id: string }[] =
      [];
    for (let i = 0; i < 81; i++) {
      const n1 = nodes[i];
      for (let j = i + 1; j < 81; j++) {
        const n2 = nodes[j];
        if (n1.row === n2.row || n1.col === n2.col || n1.block === n2.block) {
          e.push({
            x1: n1.x,
            y1: n1.y,
            x2: n2.x,
            y2: n2.y,
            id: `${i}-${j}`,
          });
        }
      }
    }
    return e;
  }, [nodes]);

  return (
    <div className="relative aspect-square w-full select-none overflow-visible">
      <svg
        viewBox={`0 0 ${size} ${size}`}
        className="h-full w-full overflow-visible"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Draw Sudoku Grid Lines (Classic Board) */}
        <g
          className="transition-all duration-1000 ease-in-out"
          style={{
            opacity: internalGridMode ? 1 : 0,
            transform: `scale(${internalGridMode ? 1 : 0.95})`,
            transformOrigin: 'center',
          }}
        >
          {Array.from({ length: 10 }).map((_, i) => (
            <React.Fragment key={`grid-${i}`}>
              <line
                x1={padding + i * cellSize - cellSize / 2}
                y1={padding - cellSize / 2}
                x2={padding + i * cellSize - cellSize / 2}
                y2={padding + 8 * cellSize + cellSize / 2}
                stroke="currentColor"
                className="text-border-default/50"
                strokeWidth="1"
              />
              <line
                x1={padding - cellSize / 2}
                y1={padding + i * cellSize - cellSize / 2}
                x2={padding + 8 * cellSize + cellSize / 2}
                y2={padding + i * cellSize - cellSize / 2}
                stroke="currentColor"
                className="text-border-default/50"
                strokeWidth="1"
              />
            </React.Fragment>
          ))}
          {blockLines.map((line, i) => (
            <line
              key={`block-${i}`}
              x1={line.x1}
              y1={line.y1}
              x2={line.x2}
              y2={line.y2}
              stroke="currentColor"
              className="text-text-primary"
              strokeWidth="3"
              strokeLinecap="round"
            />
          ))}
        </g>

        {/* Background Graph Edges */}
        <g
          className="transition-opacity duration-1000 delay-500 ease-in-out"
          style={{ opacity: internalGridMode ? 0 : 0.1 }}
        >
          {edges.map((edge) => (
            <line
              key={edge.id}
              x1={edge.x1}
              y1={edge.y1}
              x2={edge.x2}
              y2={edge.y2}
              stroke="currentColor"
              strokeWidth="0.5"
            />
          ))}
        </g>

        {/* Global Edge Highlights */}
        {!internalGridMode && highlightAllEdges && (
          <g>
            {edges.map((edge) => (
              <line
                key={`global-edge-${edge.id}`}
                x1={edge.x1}
                y1={edge.y1}
                x2={edge.x2}
                y2={edge.y2}
                className="stroke-primary/40"
                strokeWidth="1.5"
              />
            ))}
          </g>
        )}

        {/* Selected Node Connections */}
        {!internalGridMode && selectedIndex !== null && !highlightAllEdges && (
          <g>
            {edges
              .filter(
                (e) =>
                  e.id.startsWith(`${selectedIndex}-`) ||
                  e.id.endsWith(`-${selectedIndex}`),
              )
              .map((edge) => (
                <line
                  key={`active-${edge.id}`}
                  x1={edge.x1}
                  y1={edge.y1}
                  x2={edge.x2}
                  y2={edge.y2}
                  className="animate-pulse stroke-primary"
                  strokeWidth="2"
                  strokeDasharray="4 2"
                />
              ))}
          </g>
        )}

        {/* Nodes */}
        {nodes.map((node) => {
          const isInitial = initialIndices.has(node.id);
          const isSelected = selectedIndex === node.id;
          const isBacktracking = backtrackingIndex === node.id;
          const isInvalid = invalidIndices.has(node.id);
          const value = board[node.id];

          let fill = 'fill-white';
          let stroke = highlightAllNodes
            ? 'stroke-primary'
            : 'stroke-border-default';
          let textFill = 'fill-text-primary';

          if (isSelected) {
            fill = 'fill-primary';
            stroke = 'stroke-primary';
            textFill = 'fill-white';
          } else if (isBacktracking) {
            fill = 'fill-error/20';
            stroke = 'stroke-error';
            textFill = 'fill-error';
          } else if (isInvalid) {
            fill = 'fill-error/10';
            stroke = 'stroke-error';
            textFill = 'fill-error';
          } else if (isInitial) {
            fill = internalGridMode ? 'fill-transparent' : 'fill-bg-surface';
            textFill = 'font-bold fill-text-primary';
          }

          // Fixed: Animate radius/size instead of using scale property to prevent coordinate shifts and clipping
          const baseR = isSelected ? 24 : 18;
          const displayR = highlightAllNodes ? baseR * 1.2 : baseR;

          const baseRectSize = cellSize * 0.9;
          const displayRectSize = highlightAllNodes
            ? baseRectSize * 1.1
            : baseRectSize;

          return (
            <g
              key={node.id}
              className="cursor-pointer"
              onClick={() => onCellClick(node.id)}
              style={{
                transform: `translate(${node.x}px, ${node.y}px)`,
                transition: 'transform 0.7s ease-out',
              }}
            >
              {internalGridMode ? (
                <rect
                  x={-displayRectSize / 2}
                  y={-displayRectSize / 2}
                  width={displayRectSize}
                  height={displayRectSize}
                  rx={4}
                  className={`${fill} ${stroke} stroke-1 transition-all duration-300`}
                />
              ) : (
                <circle
                  cx={0}
                  cy={0}
                  r={displayR}
                  className={`${fill} ${stroke} ${
                    highlightAllNodes ? 'stroke-3' : 'stroke-[2.5]'
                  } transition-all duration-300`}
                />
              )}

              {value !== 0 && (
                <text
                  x={0}
                  y={0}
                  dy=".35em"
                  textAnchor="middle"
                  className={`${textFill} pointer-events-none select-none font-mono font-bold transition-all duration-300`}
                  style={{ fontSize: internalGridMode ? '18px' : '13px' }}
                >
                  {value}
                </text>
              )}
            </g>
          );
        })}
      </svg>

      {/* Overlay hint during Grid Mode */}
      {internalGridMode && (
        <div className="absolute inset-x-0 bottom-8 text-center animate-fade-in">
          <span className="bg-text-primary text-white text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full shadow-lg">
            Abstracting Grid...
          </span>
        </div>
      )}
    </div>
  );
};
