import { useEffect, useState } from 'react';
import { ArrowLeftRight, Columns2, Grid2x2, Rows2, RotateCcw } from 'lucide-react';
import { WordPane } from './components/WordPane';

const STORAGE_KEY_LEFT = 'splitword:left';
const STORAGE_KEY_RIGHT = 'splitword:right';
const STORAGE_KEY_BOTTOM_LEFT = 'splitword:bottom-left';
const STORAGE_KEY_BOTTOM_RIGHT = 'splitword:bottom-right';
const STORAGE_KEY_ORIENTATION = 'splitword:orientation';
const STORAGE_KEY_GRID_MODE = 'splitword:grid-mode';

type SplitOrientation = 'horizontal' | 'vertical';
type GridMode = '1x2' | '2x2';

function readStoredValue(key: string, fallback = ''): string {
  try {
    return window.localStorage.getItem(key) ?? fallback;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [leftWord, setLeftWord] = useState<string>(() => readStoredValue(STORAGE_KEY_LEFT));
  const [rightWord, setRightWord] = useState<string>(() => readStoredValue(STORAGE_KEY_RIGHT));
  const [bottomLeftWord, setBottomLeftWord] = useState<string>(() =>
    readStoredValue(STORAGE_KEY_BOTTOM_LEFT)
  );
  const [bottomRightWord, setBottomRightWord] = useState<string>(() =>
    readStoredValue(STORAGE_KEY_BOTTOM_RIGHT)
  );
  const [gridMode, setGridMode] = useState<GridMode>(() => {
    const saved = readStoredValue(STORAGE_KEY_GRID_MODE);
    return saved === '2x2' ? '2x2' : '1x2';
  });
  const [orientation, setOrientation] = useState<SplitOrientation>(() => {
    const saved = readStoredValue(STORAGE_KEY_ORIENTATION);
    if (saved === 'horizontal' || saved === 'vertical') return saved;
    if (typeof window !== 'undefined' && window.innerWidth < 768) return 'vertical';
    return 'horizontal';
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY_LEFT, leftWord);
    } catch {
      // Ignore storage errors
    }
  }, [leftWord]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY_RIGHT, rightWord);
    } catch {
      // Ignore storage errors
    }
  }, [rightWord]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY_BOTTOM_LEFT, bottomLeftWord);
    } catch {
      // Ignore storage errors
    }
  }, [bottomLeftWord]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY_BOTTOM_RIGHT, bottomRightWord);
    } catch {
      // Ignore storage errors
    }
  }, [bottomRightWord]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY_ORIENTATION, orientation);
    } catch {
      // Ignore storage errors
    }
  }, [orientation]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY_GRID_MODE, gridMode);
    } catch {
      // Ignore storage errors
    }
  }, [gridMode]);

  const handleSwap = () => {
    setLeftWord(rightWord);
    setRightWord(leftWord);
    if (gridMode === '2x2') {
      setBottomLeftWord(bottomRightWord);
      setBottomRightWord(bottomLeftWord);
    }
  };

  const handleClearAll = () => {
    setLeftWord('');
    setRightWord('');
    if (gridMode === '2x2') {
      setBottomLeftWord('');
      setBottomRightWord('');
    }
  };

  const handleToggleOrientation = () => {
    setOrientation((prev) => (prev === 'horizontal' ? 'vertical' : 'horizontal'));
  };

  const handleToggleGridMode = () => {
    setGridMode((prev) => {
      const next = prev === '1x2' ? '2x2' : '1x2';
      if (next === '1x2') {
        setOrientation('horizontal');
      }
      return next;
    });
  };

  const hasAnyWord =
    leftWord.trim().length > 0 ||
    rightWord.trim().length > 0 ||
    (gridMode === '2x2' &&
      (bottomLeftWord.trim().length > 0 || bottomRightWord.trim().length > 0));
  const firstLabel = orientation === 'horizontal' ? 'Left' : 'Top';
  const secondLabel = orientation === 'horizontal' ? 'Right' : 'Bottom';

  const gridLayoutClass =
    gridMode === '2x2'
      ? 'grid-cols-2 grid-rows-2'
      : orientation === 'horizontal'
      ? 'grid-cols-2 grid-rows-1'
      : 'grid-cols-1 grid-rows-2';

  return (
    <div className="flex h-dvh flex-col overflow-hidden bg-[#FAFAF9] text-zinc-900">
      {/* Slim 3-zone utility top bar */}
      <header className="flex shrink-0 items-center justify-between gap-4 border-b border-zinc-200 bg-[#FAFAF9] px-5 py-3 sm:px-8">
        <span className="font-display text-lg font-bold tracking-tight text-zinc-900 whitespace-nowrap shrink-0">
          SplitWord
        </span>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={handleToggleGridMode}
            aria-label={
              gridMode === '1x2' ? 'Switch to 2 by 2 grid' : 'Switch to 1 by 2 grid'
            }
            className="inline-flex h-10 items-center gap-2 rounded-lg border border-zinc-200 bg-white px-3 text-xs sm:text-sm font-medium text-zinc-700 whitespace-nowrap shrink-0 transition-colors hover:bg-zinc-100 hover:text-zinc-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900"
          >
            {gridMode === '1x2' ? (
              <>
                <Grid2x2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>2×2</span>
              </>
            ) : (
              <>
                <Columns2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>1×2</span>
              </>
            )}
          </button>

          {gridMode === '1x2' && (
            <button
              type="button"
              onClick={handleToggleOrientation}
              aria-label={
                orientation === 'horizontal'
                  ? 'Switch to top and bottom split'
                  : 'Switch to side by side split'
              }
              className="inline-flex h-10 items-center gap-2 rounded-lg border border-zinc-200 bg-white px-3 text-xs sm:text-sm font-medium text-zinc-700 whitespace-nowrap shrink-0 transition-colors hover:bg-zinc-100 hover:text-zinc-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900"
            >
              {orientation === 'horizontal' ? (
                <>
                  <Rows2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span className="hidden sm:inline">Stack</span>
                </>
              ) : (
                <>
                  <Columns2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span className="hidden sm:inline">Side by side</span>
                </>
              )}
            </button>
          )}

          <button
            type="button"
            onClick={handleSwap}
            disabled={!hasAnyWord}
            aria-label="Swap words"
            className="inline-flex h-10 items-center gap-2 rounded-lg border border-zinc-200 bg-white px-3 text-xs sm:text-sm font-medium text-zinc-700 whitespace-nowrap shrink-0 transition-colors hover:bg-zinc-100 hover:text-zinc-900 disabled:cursor-not-allowed disabled:opacity-45 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900"
          >
            <ArrowLeftRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span className="hidden sm:inline">Swap</span>
          </button>

          <button
            type="button"
            onClick={handleClearAll}
            disabled={!hasAnyWord}
            aria-label={gridMode === '2x2' ? 'Clear all words' : 'Clear both words'}
            className="inline-flex h-10 items-center gap-2 rounded-lg bg-zinc-900 px-4 text-xs sm:text-sm font-medium text-white whitespace-nowrap shrink-0 transition-colors hover:bg-zinc-800 disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900"
          >
            <RotateCcw className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Clear</span>
          </button>
        </div>
      </header>

      {/* Split canvas (1x2 or 2x2) */}
      <main className={`grid flex-1 min-h-0 gap-px bg-zinc-200 ${gridLayoutClass}`}>
        {gridMode === '1x2' ? (
          <>
            <WordPane
              side="left"
              label={firstLabel}
              word={leftWord}
              surfaceClassName="bg-[#FAFAF9]"
              onChangeWord={setLeftWord}
              onClear={() => setLeftWord('')}
            />

            <WordPane
              side="right"
              label={secondLabel}
              word={rightWord}
              surfaceClassName="bg-[#F2F1EC]"
              onChangeWord={setRightWord}
              onClear={() => setRightWord('')}
            />
          </>
        ) : (
          <>
            <WordPane
              side="top-left"
              label="Top left"
              word={leftWord}
              surfaceClassName="bg-[#FAFAF9]"
              compact
              onChangeWord={setLeftWord}
              onClear={() => setLeftWord('')}
            />

            <WordPane
              side="top-right"
              label="Top right"
              word={rightWord}
              surfaceClassName="bg-[#F2F1EC]"
              compact
              onChangeWord={setRightWord}
              onClear={() => setRightWord('')}
            />

            <WordPane
              side="bottom-left"
              label="Bottom left"
              word={bottomLeftWord}
              surfaceClassName="bg-[#F2F1EC]"
              compact
              onChangeWord={setBottomLeftWord}
              onClear={() => setBottomLeftWord('')}
            />

            <WordPane
              side="bottom-right"
              label="Bottom right"
              word={bottomRightWord}
              surfaceClassName="bg-[#FAFAF9]"
              compact
              onChangeWord={setBottomRightWord}
              onClear={() => setBottomRightWord('')}
            />
          </>
        )}
      </main>
    </div>
  );
}
