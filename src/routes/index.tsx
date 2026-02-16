import { createFileRoute } from '@tanstack/react-router';
import { useEffect, useId, useRef, useState } from 'react';

export const Route = createFileRoute('/')({
  component: App,
});

function App() {
  const [artboardWidth, setArtboardWidth] = useState(1920);
  const [artboardHeight, setArtboardHeight] = useState(1200);
  const [scale, setScale] = useState(1);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const updateScale = () => {
      if (!containerRef.current) return;

      const containerWidth = window.innerWidth;
      const containerHeight = window.innerHeight;

      // Calculate scale to fit within viewport with padding
      const scaleX = (containerWidth * 0.85) / artboardWidth;
      const scaleY = (containerHeight * 0.85) / artboardHeight;
      const newScale = Math.min(scaleX, scaleY, 1); // Don't scale up beyond 100%

      setScale(newScale);
    };

    // Delay initial calculation to ensure DOM is ready
    const timer = setTimeout(updateScale, 100);
    window.addEventListener('resize', updateScale);
    return () => {
      clearTimeout(timer);
      window.removeEventListener('resize', updateScale);
    };
  }, [artboardWidth, artboardHeight]);

  return (
    <div
      ref={containerRef}
      className="flex flex-col items-center justify-center py-8"
    >
      <div
        className="transition-all duration-200"
        style={{
          width: `${artboardWidth * scale}px`,
          height: `${artboardHeight * scale}px`,
        }}
      >
        <div
          className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl border border-gray-200 dark:border-gray-700 overflow-hidden origin-top-left transition-transform duration-200"
          style={{
            width: `${artboardWidth}px`,
            height: `${artboardHeight}px`,
            transform: `scale(${scale})`,
          }}
        >
          <div className="w-full h-full flex items-center justify-center">
            <div className="flex flex-col justify-center items-center">
              <div className="w-[1920px] scale-75 rounded-2xl overflow-hidden">
                <div className="py-6 px-6 bg-zinc-50 border-b border-zinc-200">
                  <div className="flex gap-2.5">
                    <div className="size-4 border border-red-600 bg-red-400 rounded-full"></div>
                    <div className="size-4 border border-yellow-600 bg-yellow-400 rounded-full"></div>
                    <div className="size-4 border border-green-600 bg-green-400 rounded-full"></div>
                  </div>
                </div>
                <div className="flex items-center justify-center">
                  <div className="mt-2 flex justify-center rounded-lg border border-dashed border-gray-900/25 px-6 py-10">
                    <div className="text-center">
                      {/*<PhotoIcon aria-hidden="true" className="mx-auto size-12 text-gray-300" />*/}
                      <div className="mt-4 flex text-sm/6 text-gray-600">
                        <label
                          htmlFor="file-upload"
                          className="relative cursor-pointer rounded-md bg-transparent font-semibold text-indigo-600 focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-indigo-600 hover:text-indigo-500"
                        >
                          <span>Upload a file</span>
                          <input
                            id={useId()}
                            name="file-upload"
                            type="file"
                            className="sr-only"
                          />
                        </label>
                        <p className="pl-1">or drag and drop</p>
                      </div>
                      <p className="text-xs/5 text-gray-600">
                        PNG, JPG, GIF up to 10MB
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="text-gray-600 text-center mt-4">
        <p className="text-sm">Artboard - Create your browser UI mocks here</p>
        <p className="text-xs mt-2">
          {artboardWidth} × {artboardHeight} (Scale: {Math.round(scale * 100)}%)
        </p>
      </div>
    </div>
  );
}
