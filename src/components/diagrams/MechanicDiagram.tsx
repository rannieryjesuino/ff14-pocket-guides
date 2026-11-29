import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Pause, Play, RotateCcw, SkipBack, SkipForward } from 'lucide-react';
import type { DiagramDefinition } from '../../types/domain';
import { usePersonalState } from '../../state/PersonalStateContext';
import { formatMessage, getMessages } from '../../i18n';
import { ArenaSceneSvg } from './ArenaSceneSvg';
import { compileTemplateDiagram } from './templates';
import { CUSTOM_DIAGRAM_REGISTRY } from './CustomDiagrams';

interface MechanicDiagramProps {
  diagram: DiagramDefinition;
  compact?: boolean;
}

export const MechanicDiagram: React.FC<MechanicDiagramProps> = ({ diagram, compact = false }) => {
  const { state, prefersReducedMotion } = usePersonalState();
  const t = getMessages(state.locale);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [isVisible, setIsVisible] = useState(true);
  const [stepIndex, setStepIndex] = useState(0);
  const defaultAutoPlay = state.animationPlayback === 'autoplay' && !prefersReducedMotion;
  const [playOverride, setPlayOverride] = useState<boolean | null>(null);

  const compiledScene = useMemo(() => {
    if (diagram.mode === 'scene') return diagram;
    if (diagram.mode === 'template') return compileTemplateDiagram(diagram);
    return null;
  }, [diagram]);

  const customSpec = diagram.mode === 'custom' ? CUSTOM_DIAGRAM_REGISTRY[diagram.customId] : null;

  const totalSteps = compiledScene
    ? compiledScene.steps.length
    : customSpec
      ? customSpec.stepLabels.length
      : 1;

  const isDynamic =
    totalSteps > 1 && (compiledScene ? compiledScene.animated : Boolean(customSpec));

  const wantsPlaying = playOverride ?? defaultAutoPlay;
  const isPlaying = isDynamic && wantsPlaying && isVisible;

  // Reset step when diagram definition or global playback preference changes
  useEffect(() => {
    setStepIndex(0);
    setPlayOverride(null);
  }, [diagram, state.animationPlayback, prefersReducedMotion]);

  // Pause off-screen animations to avoid unnecessary load and distraction
  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          setIsVisible(entry.isIntersecting);
        }
      },
      { threshold: 0.15 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Auto-loop timer
  useEffect(() => {
    if (!isPlaying || totalSteps <= 1) return;
    const duration =
      compiledScene?.steps[stepIndex]?.durationMs ?? 2300;
    const timer = window.setTimeout(() => {
      setStepIndex((prev) => (prev + 1) % totalSteps);
    }, duration);
    return () => window.clearTimeout(timer);
  }, [isPlaying, stepIndex, totalSteps, compiledScene]);

  const safeStepIndex = Math.min(stepIndex, Math.max(0, totalSteps - 1));
  const currentStepLabel = compiledScene
    ? compiledScene.steps[safeStepIndex]?.label
    : customSpec?.stepLabels[safeStepIndex];

  const legendItems = compiledScene?.legend ?? customSpec?.legend;

  const handleCanvasClick = () => {
    if (!isDynamic) return;
    setPlayOverride(isPlaying ? false : true);
  };

  const handlePrev = () => {
    setPlayOverride(false);
    setStepIndex((prev) => (prev - 1 + totalSteps) % totalSteps);
  };

  const handleNext = () => {
    setPlayOverride(false);
    setStepIndex((prev) => (prev + 1) % totalSteps);
  };

  const handleRestart = () => {
    setStepIndex(0);
    setPlayOverride(defaultAutoPlay);
  };

  const handleTogglePlay = () => {
    setPlayOverride(!isPlaying);
  };

  return (
    <div
      ref={containerRef}
      className={`diagram-frame ${compact ? 'diagram-frame--compact' : ''}`}
      data-playing={isPlaying ? 'true' : 'false'}
    >
      <div
        className={`diagram-canvas ${isDynamic ? 'diagram-canvas--interactive' : ''}`}
        onClick={handleCanvasClick}
        role={isDynamic ? 'button' : undefined}
        tabIndex={isDynamic ? 0 : undefined}
        onKeyDown={
          isDynamic
            ? (e) => {
                if (e.key === ' ' || e.key === 'Enter') {
                  e.preventDefault();
                  handleCanvasClick();
                } else if (e.key === 'ArrowRight') {
                  e.preventDefault();
                  handleNext();
                } else if (e.key === 'ArrowLeft') {
                  e.preventDefault();
                  handlePrev();
                }
              }
            : undefined
        }
        aria-label={
          isDynamic
            ? `${diagram.altText}. ${isPlaying ? 'Playing; click to pause.' : 'Paused; click to play.'}`
            : undefined
        }
      >
        {compiledScene && (
          <ArenaSceneSvg
            arena={compiledScene.arena}
            step={compiledScene.steps[safeStepIndex]}
            altText={compiledScene.altText}
            reducedMotion={prefersReducedMotion}
          />
        )}
        {diagram.mode === 'custom' && customSpec && (
          customSpec.render({
            stepIndex: safeStepIndex,
            config: diagram.config,
            altText: diagram.altText,
          })
        )}

        {isDynamic && (
          <span className="diagram-state-pill" aria-hidden="true">
            {isPlaying ? 'LOOPING' : playOverride === false ? 'PAUSED' : 'MANUAL'}
          </span>
        )}
      </div>

      {/* Step caption — always readable even when paused */}
      {currentStepLabel && (
        <div className="diagram-caption">
          {isDynamic && (
            <span className="diagram-step-counter">
              {formatMessage(t.diagram.stepOf, {
                current: safeStepIndex + 1,
                total: totalSteps,
              })}
            </span>
          )}
          <span className="diagram-step-text">{currentStepLabel}</span>
        </div>
      )}

      {/* Playback controls ONLY for dynamic multi-step diagrams */}
      {isDynamic && (
        <div className="diagram-controls" role="group" aria-label="Diagram playback controls">
          <div className="diagram-btn-group">
            <button
              type="button"
              className="diag-ctrl-btn diag-ctrl-btn--primary"
              onClick={handleTogglePlay}
              aria-label={isPlaying ? t.diagram.pause : t.diagram.play}
              title={isPlaying ? t.diagram.pause : t.diagram.play}
            >
              {isPlaying ? <Pause size={14} /> : <Play size={14} />}
              <span>{isPlaying ? t.diagram.pause : t.diagram.play}</span>
            </button>
            <button
              type="button"
              className="diag-ctrl-btn"
              onClick={handlePrev}
              aria-label={t.diagram.prevStep}
              title={t.diagram.prevStep}
            >
              <SkipBack size={14} />
            </button>
            <button
              type="button"
              className="diag-ctrl-btn"
              onClick={handleNext}
              aria-label={t.diagram.nextStep}
              title={t.diagram.nextStep}
            >
              <SkipForward size={14} />
            </button>
            <button
              type="button"
              className="diag-ctrl-btn"
              onClick={handleRestart}
              aria-label={t.diagram.restart}
              title={t.diagram.restart}
            >
              <RotateCcw size={14} />
            </button>
          </div>

          <div className="diagram-step-dots" role="tablist" aria-label="Diagram steps">
            {Array.from({ length: totalSteps }, (_, idx) => (
              <button
                key={idx}
                type="button"
                role="tab"
                aria-selected={safeStepIndex === idx}
                aria-label={`Step ${idx + 1}`}
                className={`diag-step-dot ${safeStepIndex === idx ? 'diag-step-dot--active' : ''}`}
                onClick={() => {
                  setPlayOverride(false);
                  setStepIndex(idx);
                }}
              >
                {idx + 1}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Compact legend chips */}
      {legendItems && legendItems.length > 0 && !compact && (
        <ul className="diagram-legend" aria-label="Diagram legend">
          {legendItems.map((item) => (
            <li key={item} className="diagram-legend-item">
              {item}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};
