import { useLayoutEffect, useRef, useState, type ComponentType, type ReactNode } from 'react';
import editingIsDead from '../../assets/reels/editing-is-dead.webp';
import stopChatgptCode from '../../assets/reels/stop-chatgpt-code.webp';
import claudeCredits from '../../assets/reels/claude-credits.webp';
import studentFreebies from '../../assets/reels/student-freebies.webp';
import aiLieDetector from '../../assets/reels/ai-lie-detector.webp';

/**
 * Phone-screen previews for builds that have no captured screens yet. Each screen is
 * drawn at a fixed device size and scaled to fit whatever frame it is placed in.
 */

const DEVICE = { width: 300, height: 640 };

/**
 * Scales a fixed-size child into its parent, which needs a height. By default the whole
 * device fits, centred. With `peek` (0-1) only that top fraction of the device has to
 * fit: it is drawn larger, anchored near the top, and the rest is cropped by the frame.
 */
function FitBox({ children, peek }: { children: ReactNode; peek?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0);
  useLayoutEffect(() => {
    const element = ref.current;
    if (!element) return;
    const update = () => {
      const width = element.clientWidth;
      const height = element.clientHeight || Infinity;
      const fitHeight = peek ? DEVICE.height * peek : DEVICE.height;
      setScale(Math.min((peek ? 0.86 : 1) * width / DEVICE.width, height / fitHeight));
    };
    update();
    const observer = new ResizeObserver(update);
    observer.observe(element);
    return () => observer.disconnect();
  }, [peek]);
  return (
    <div ref={ref} className={`relative h-full w-full ${peek ? 'overflow-hidden' : ''}`}>
      <div className={`absolute left-1/2 ${peek ? 'top-[6%] origin-top' : 'top-1/2'}`}
        style={{ width: DEVICE.width, height: DEVICE.height, transform: peek ? `translateX(-50%) scale(${scale})` : `translate(-50%, -50%) scale(${scale})` }}>
        {children}
      </div>
    </div>
  );
}

/** Real BuiltbyGSV reel covers, produced with the studio's own video pipeline. */
export const REEL_COVERS = [editingIsDead, stopChatgptCode, claudeCredits, studentFreebies, aiLieDetector];

/** Project id → phone-screen preview, for projects without captured screens. */
export const CONCEPT_SCREENS: Record<string, ComponentType> = {};

/** The preview for a project, scaled to fill its frame; null when it has none. The frame needs a height. */
export function ConceptCover({ projectId, className = '', peek }: { projectId: string; className?: string; peek?: number }) {
  const Screen = CONCEPT_SCREENS[projectId];
  if (!Screen) return null;
  return <div aria-hidden="true" className={className}><FitBox peek={peek}><Screen /></FitBox></div>;
}
