"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { FiChevronLeft, FiChevronRight, FiX, FiExternalLink, FiPause, FiPlay } from "react-icons/fi";
import SelectionFrame from "@/components/design/SelectionFrame";
import { PROJECTS } from "@/content/projects";
import { getVisibleSkillContent, SKILL_CONSTELLATIONS, type SkillGroup, type SkillNode } from "@/content/skills";

const content = getVisibleSkillContent();
const autoplayInterval = SKILL_CONSTELLATIONS.carousel.intervalMs;
const groupCount = content.groups.length;
const wrapGroupIndex = (index: number) => (index % groupCount + groupCount) % groupCount;

function SkillScene({
  group,
  selectedId,
  hoveredId,
  interactive,
  onSelect,
  onHover,
  buttonRefs,
}: {
  group: SkillGroup;
  selectedId: string | null;
  hoveredId: string | null;
  interactive: boolean;
  onSelect: (node: SkillNode) => void;
  onHover: (id: string | null) => void;
  buttonRefs?: React.MutableRefObject<Record<string, HTMLButtonElement | null>>;
}) {
  const nodes = content.nodes.filter((node) => node.groupId === group.id).sort((a, b) => a.order - b.order);
  const nodeById = new Map(nodes.map((node) => [node.id, node]));
  const edges = content.connections.filter((edge) => nodeById.has(edge.sourceNodeId) && nodeById.has(edge.targetNodeId));
  const layout = group.layout.viewBox;
  const focusId = hoveredId ?? selectedId;
  const connected = new Set(edges.filter((edge) => edge.sourceNodeId === focusId || edge.targetNodeId === focusId).flatMap((edge) => [edge.sourceNodeId, edge.targetNodeId]));

  return <div className="skills-atlas__scene-wrap" style={{ aspectRatio: `${layout.width} / ${layout.height}` }} role="group" aria-label={`${group.title} skill constellation`}>
    <svg className="skills-atlas__scene" viewBox={`0 0 ${layout.width} ${layout.height}`} preserveAspectRatio="none" aria-hidden="true">
      <g className="skills-atlas__edges">
        {edges.map((edge) => {
          const source = nodeById.get(edge.sourceNodeId)!;
          const target = nodeById.get(edge.targetNodeId)!;
          const emphasized = focusId && (edge.sourceNodeId === focusId || edge.targetNodeId === focusId);
          const dimmed = focusId && !emphasized;
          return <line key={edge.id} className={emphasized ? "is-connected" : dimmed ? "is-dimmed" : ""} x1={source.x * layout.width / 100} y1={source.y * layout.height / 100} x2={target.x * layout.width / 100} y2={target.y * layout.height / 100} />;
        })}
      </g>
    </svg>
    <div className="skills-atlas__node-layer">
      {nodes.map((node) => {
        const selected = selectedId === node.id;
        const emphasized = node.id === focusId || connected.has(node.id);
        const dimmed = !!focusId && !emphasized;
        const position = node.labelPosition ?? { dx: 0, dy: 22, anchor: "middle" as const };
        const labelSide = position.dy < 0 ? "above" : "below";
        return <div key={node.id} className={`skills-atlas__node${selected ? " is-selected" : ""}${dimmed ? " is-dimmed" : ""}`} style={{ left: `${node.x}%`, top: `${node.y}%`, "--group-accent": group.accent } as React.CSSProperties}>
          {interactive ? <button ref={(el) => { if (buttonRefs) buttonRefs.current[node.id] = el; }} type="button" className="skills-atlas__node-hit" aria-label={`Explore ${node.label}`} aria-pressed={selected} onClick={() => onSelect(node)} onMouseEnter={() => onHover(node.id)} onMouseLeave={() => onHover(null)} onFocus={() => onHover(node.id)} onBlur={() => onHover(null)}>
            <span className="skills-atlas__square" aria-hidden="true" />
            <span className={`skills-atlas__node-label is-${labelSide} anchor-${position.anchor ?? "middle"}`} style={{ "--label-dx": `${position.dx}px`, "--label-gap": `${Math.max(36, Math.abs(position.dy))}px` } as React.CSSProperties}>{node.label}</span>
          </button> : <span className="skills-atlas__preview-node" aria-hidden="true"><span className="skills-atlas__square-preview" /><span className={`skills-atlas__label-preview is-${labelSide} anchor-${position.anchor ?? "middle"}`} style={{ "--label-dx": `${position.dx}px`, "--label-gap": `${Math.max(36, Math.abs(position.dy))}px` } as React.CSSProperties}>{node.label}</span></span>}
        </div>;
      })}
    </div>
  </div>;
}

const SkillsSection = () => {
  // Two leading/trailing slides keep both neighbors present while looping.
  const [trackIndex, setTrackIndex] = useState(2);
  const [isSnappingTrack, setIsSnappingTrack] = useState(false);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [isSheetOpen, setSheetOpen] = useState(false);
  const [viewportWidth, setViewportWidth] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [isVisible, setVisible] = useState(false);
  const [isDocumentVisible, setDocumentVisible] = useState(true);
  const [resumeGeneration, setResumeGeneration] = useState(0);
  const [isInteracting, setInteracting] = useState(false);
  const [manualPause, setManualPause] = useState(false);
  const [progressKey, setProgressKey] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const interactionTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const remainingTime = useRef(autoplayInterval);
  const timerStartedAt = useRef(0);
  const evidenceHeadingRef = useRef<HTMLHeadingElement>(null);
  const buttonRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const pointerStart = useRef<{ x: number; y: number } | null>(null);
  const groupIndex = wrapGroupIndex(trackIndex - 2);
  const activeGroup = content.groups[groupIndex] ?? content.groups[0];
  const slideRatio = viewportWidth < 640 ? 0.7 : viewportWidth < 1024 ? 0.7 : 0.58;
  const selected = content.nodes.find((node) => node.id === selectedId && node.groupId === activeGroup.id) ?? null;
  const evidence = useMemo(() => selected ? content.evidence.filter((item) => item.nodeId === selected.id) : [], [selected]);

  const writeUrl = (groupSlug: string, nodeSlug?: string) => {
    const url = new URL(window.location.href);
    url.hash = "skills";
    url.searchParams.set("skillsGroup", groupSlug);
    if (nodeSlug) url.searchParams.set("skillsNode", nodeSlug);
    else url.searchParams.delete("skillsNode");
    window.history.pushState({}, "", url);
  };

  const selectGroup = useCallback((next: number) => {
    const target = wrapGroupIndex(next);
    const forward = wrapGroupIndex(target - groupIndex);
    const backward = forward - groupCount;
    const delta = next > groupIndex ? forward : next < groupIndex ? backward : 0;
    if (delta === 0) return;
    remainingTime.current = autoplayInterval;
    setTrackIndex((index) => index + delta);
    setSelectedId(null);
    setHoveredId(null);
    setSheetOpen(false);
    setProgressKey((key) => key + 1);
    writeUrl(content.groups[target].slug);
  }, [groupIndex]);

  const onTrackTransitionEnd = (event: React.TransitionEvent<HTMLDivElement>) => {
    if (event.target !== event.currentTarget || event.propertyName !== "transform") return;
    const lastOriginalSlide = groupCount + 1;
    if (trackIndex === 1) {
      setIsSnappingTrack(true);
      setTrackIndex(lastOriginalSlide);
    } else if (trackIndex === groupCount + 2) {
      setIsSnappingTrack(true);
      setTrackIndex(2);
    } else {
      return;
    }
    requestAnimationFrame(() => requestAnimationFrame(() => setIsSnappingTrack(false)));
  };

  useEffect(() => {
    if (!reducedMotion) return;
    if (trackIndex === 1) setTrackIndex(groupCount + 1);
    else if (trackIndex === groupCount + 2) setTrackIndex(2);
  }, [reducedMotion, trackIndex]);

  useEffect(() => {
    const onPopState = () => {
      const params = new URLSearchParams(window.location.search);
      const found = content.groups.findIndex((group) => group.slug === params.get("skillsGroup"));
      const nextIndex = found < 0 ? 0 : found;
      const group = content.groups[nextIndex];
      const node = content.nodes.find((item) => item.groupId === group.id && item.slug === params.get("skillsNode"));
      setIsSnappingTrack(true);
      setTrackIndex(nextIndex + 2);
      requestAnimationFrame(() => requestAnimationFrame(() => setIsSnappingTrack(false)));
      setSelectedId(node?.id ?? null);
      setSheetOpen(!!node);
    };
    onPopState();
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.15 });
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const restoreCarousel = () => {
      const visible = !document.hidden;
      setDocumentVisible(visible);
      if (!visible) return;
      setTrackIndex(groupIndex + 2);
      setIsSnappingTrack(true);
      setResumeGeneration((generation) => generation + 1);
      requestAnimationFrame(() => requestAnimationFrame(() => setIsSnappingTrack(false)));
    };
    setDocumentVisible(!document.hidden);
    document.addEventListener("visibilitychange", restoreCarousel);
    return () => document.removeEventListener("visibilitychange", restoreCarousel);
  }, [groupIndex]);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (!SKILL_CONSTELLATIONS.carousel.autoplay || manualPause || reducedMotion || !isVisible || !isDocumentVisible || isInteracting || selected) return;
    const delay = remainingTime.current;
    let timerElapsed = false;
    timerStartedAt.current = performance.now();
    const timer = setTimeout(() => {
      timerElapsed = true;
      remainingTime.current = autoplayInterval;
      selectGroup(groupIndex + 1);
    }, delay);
    return () => {
      clearTimeout(timer);
      if (!timerElapsed) remainingTime.current = Math.max(0, delay - (performance.now() - timerStartedAt.current));
    };
  }, [groupIndex, isVisible, isDocumentVisible, isInteracting, manualPause, reducedMotion, selected, selectGroup, trackIndex]);

  useEffect(() => () => { if (interactionTimer.current) clearTimeout(interactionTimer.current); }, []);

  useEffect(() => {
    const updateWidth = () => setViewportWidth(window.innerWidth);
    updateWidth();
    window.addEventListener("resize", updateWidth);
    return () => window.removeEventListener("resize", updateWidth);
  }, []);

  const keepPausedBriefly = () => {
    setInteracting(true);
    if (interactionTimer.current) clearTimeout(interactionTimer.current);
    interactionTimer.current = setTimeout(() => setInteracting(false), 4500);
  };

  const closeEvidence = useCallback((returnFocus = false) => {
    setSelectedId(null);
    setSheetOpen(false);
    writeUrl(activeGroup.slug);
    if (returnFocus && selected) requestAnimationFrame(() => buttonRefs.current[selected.id]?.focus());
  }, [activeGroup.slug, selected]);

  useEffect(() => {
    if (selected) evidenceHeadingRef.current?.focus();
  }, [selected]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape" && selected) closeEvidence(true);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [closeEvidence, selected]);

  useEffect(() => {
    if (!isVisible) return;
    const onCarouselKeyDown = (event: KeyboardEvent) => {
      if (event.altKey || event.metaKey || event.ctrlKey) return;
      if (event.target instanceof Element) {
        const editable = event.target.closest<HTMLElement>("input, textarea, select, [contenteditable='true']");
        if (editable) {
          const rect = editable.getBoundingClientRect();
          const onscreen = rect.width > 0 && rect.height > 0 && rect.right > 0 && rect.left < window.innerWidth && rect.bottom > 0 && rect.top < window.innerHeight;
          if (onscreen) return;
        }
      }
      if (event.key === "ArrowRight") { event.preventDefault(); selectGroup(groupIndex + 1); }
      if (event.key === "ArrowLeft") { event.preventDefault(); selectGroup(groupIndex - 1); }
    };
    window.addEventListener("keydown", onCarouselKeyDown);
    return () => window.removeEventListener("keydown", onCarouselKeyDown);
  }, [groupIndex, isVisible, selectGroup]);

  const selectNode = (node: SkillNode) => {
    setSelectedId(node.id);
    setSheetOpen(true);
    writeUrl(activeGroup.slug, node.slug);
  };

  const evidenceName = (item: (typeof content.evidence)[number]) => item.projectSlug ? PROJECTS.find((project) => project.slug === item.projectSlug)?.title ?? item.projectSlug : item.projectTitle;
  const slides = [content.groups[groupCount - 2], content.groups[groupCount - 1], ...content.groups, content.groups[0], content.groups[1]];

  const onPointerUp = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!pointerStart.current) return;
    const dx = event.clientX - pointerStart.current.x;
    const dy = event.clientY - pointerStart.current.y;
    pointerStart.current = null;
    if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy)) selectGroup(groupIndex + (dx < 0 ? 1 : -1));
  };

  return (
    <section ref={sectionRef} id="skills" className={`skills-atlas relative flex min-h-dvh snap-start flex-col overflow-hidden px-5 pb-4 pt-16 sm:h-dvh sm:px-10 sm:pt-14${reducedMotion ? " is-reduced-motion" : ""}`} aria-labelledby="skills-heading" style={{ "--group-accent": activeGroup.accent, "--carousel-transition": isSnappingTrack ? "0ms" : `${content.carousel.transitionMs}ms` } as React.CSSProperties}>
      <div className="mx-0 mt-4 mb-3 flex w-full max-w-7xl items-center justify-between gap-4 sm:mb-5">
        <SelectionFrame rotate={-1} color="purple"><h2 id="skills-heading" className="px-3 py-1 font-display text-2xl leading-none sm:px-6 sm:py-2 sm:text-4xl lg:text-5xl">SKILLS.md</h2></SelectionFrame>
        <p className="hidden max-w-xs text-right font-mono text-xs leading-relaxed text-neutral-500 sm:block">TOOLS I USE TO BUILD, EVALUATE, AND SHIP AI SYSTEMS.</p>
      </div>

      <div className={`skills-atlas__carousel${isInteracting || !!selected || manualPause ? " is-paused" : ""}`} onPointerEnter={() => setInteracting(true)} onPointerLeave={() => setInteracting(false)} onFocusCapture={() => setInteracting(true)} onBlurCapture={(event) => { if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setInteracting(false); }} onPointerDown={(event) => { pointerStart.current = { x: event.clientX, y: event.clientY }; keepPausedBriefly(); }} onPointerUp={onPointerUp} onPointerCancel={() => { pointerStart.current = null; }} aria-roledescription="carousel" aria-label="Skill constellations">
        <div key={resumeGeneration} className="skills-atlas__track" onTransitionEnd={onTrackTransitionEnd} style={{ "--slide-width": `${slideRatio * 100}vw`, "--track-index": trackIndex } as React.CSSProperties}>
          {slides.map((group, slideIndex) => {
            const isActive = slideIndex === trackIndex;
            return <article key={`${slideIndex}-${group.id}`} className={`skills-atlas__slide${isActive ? " is-active" : ""}`} style={{ width: `${slideRatio * 100}vw`, flexBasis: `${slideRatio * 100}vw` }}>
              {isActive ? <div>
                <SkillScene group={group} selectedId={selectedId} hoveredId={hoveredId} interactive onSelect={selectNode} onHover={setHoveredId} buttonRefs={buttonRefs} />
              </div> : <button type="button" className="skills-atlas__neighbor-hit" aria-label={`Show ${group.title} constellation`} onClick={() => selectGroup(groupIndex + (slideIndex < trackIndex ? -1 : 1))}>
                <SkillScene group={group} selectedId={null} hoveredId={null} interactive={false} onSelect={selectNode} onHover={setHoveredId} />
              </button>}
            </article>;
          })}
        </div>

        <div className="skills-atlas__caption-rail" role="group" aria-label="Previous, current, and next skill groups">
          <button type="button" className="skills-atlas__caption is-neighbor neighbor-prev" style={{ "--group-accent": content.groups[wrapGroupIndex(groupIndex - 1)].accent } as React.CSSProperties} aria-label={`Show ${content.groups[wrapGroupIndex(groupIndex - 1)].title} constellation`} onClick={() => selectGroup(groupIndex - 1)}>
            <span className="skills-atlas__caption-title" role="heading" aria-level={3}>{content.groups[wrapGroupIndex(groupIndex - 1)].title}</span><span className="skills-atlas__caption-description">{content.groups[wrapGroupIndex(groupIndex - 1)].description}</span>
          </button>
          <button type="button" className="skills-atlas__caption is-current" style={{ "--group-accent": activeGroup.accent } as React.CSSProperties} aria-label={`Current group: ${activeGroup.title}`} aria-current="true" onClick={() => selectGroup(groupIndex)}>
            <span className="skills-atlas__caption-title" role="heading" aria-level={3}>{activeGroup.title}</span><span className="skills-atlas__caption-description">{activeGroup.description}</span>
          </button>
          <button type="button" className="skills-atlas__caption is-neighbor neighbor-next" style={{ "--group-accent": content.groups[wrapGroupIndex(groupIndex + 1)].accent } as React.CSSProperties} aria-label={`Show ${content.groups[wrapGroupIndex(groupIndex + 1)].title} constellation`} onClick={() => selectGroup(groupIndex + 1)}>
            <span className="skills-atlas__caption-title" role="heading" aria-level={3}>{content.groups[wrapGroupIndex(groupIndex + 1)].title}</span><span className="skills-atlas__caption-description">{content.groups[wrapGroupIndex(groupIndex + 1)].description}</span>
          </button>
        </div>

        <div className="skills-atlas__carousel-controls">
          <button type="button" onClick={() => selectGroup(groupIndex - 1)} aria-label="Previous constellation"><FiChevronLeft /></button>
          <div className="skills-atlas__progress" aria-hidden="true"><span key={progressKey} style={{ animationDuration: `${autoplayInterval}ms`, animationPlayState: isInteracting || manualPause || !!selected || !isVisible || !isDocumentVisible || reducedMotion ? "paused" : "running" }} /></div>
          <span>{String(groupIndex + 1).padStart(2, "0")} / {String(content.groups.length).padStart(2, "0")}</span>
          <button type="button" aria-label={manualPause ? "Play automatic constellation navigation" : "Pause automatic constellation navigation"} aria-pressed={manualPause} onClick={() => { setManualPause((paused) => !paused); remainingTime.current = autoplayInterval; setProgressKey((key) => key + 1); }}>{manualPause ? <FiPlay /> : <FiPause />}</button>
          <button type="button" onClick={() => selectGroup(groupIndex + 1)} aria-label="Next constellation"><FiChevronRight /></button>
        </div>

        {selected && <aside className={`skills-atlas__evidence${isSheetOpen ? " is-open" : ""}`} aria-labelledby="skill-evidence-title" aria-live="polite">
          <button type="button" onClick={() => closeEvidence()} className="skills-atlas__close" aria-label="Close skill evidence"><FiX /></button>
          <p className="skills-atlas__evidence-kicker">SKILL EVIDENCE</p><h3 ref={evidenceHeadingRef} id="skill-evidence-title" tabIndex={-1}>{selected.label}</h3>
          {selected.description && <p>{selected.description}</p>}
          {evidence.length ? <ul>{evidence.map((item) => <li key={item.id}>
            <strong>{evidenceName(item)}</strong><p>{item.contribution}</p>{item.outcome && <p className="skills-atlas__outcome">{item.outcome}</p>}
            {item.links?.map((link) => <a key={link} href={link} target="_blank" rel="noreferrer">Project link <FiExternalLink aria-hidden="true" /></a>)}
          </li>)}</ul> : <p className="skills-atlas__pending">Project evidence pending owner review.</p>}
        </aside>}
      </div>
    </section>
  );
};

export default SkillsSection;
