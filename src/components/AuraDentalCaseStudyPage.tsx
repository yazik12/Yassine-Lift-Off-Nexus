import { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Building2,
  Check,
  ChevronRight,
  Expand,
  Filter,
  Globe,
  Loader2,
  Minus,
  Pause,
  Play,
  Sparkles,
  Video,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { CASE_STUDIES } from '../data/advisoryData';
import {
  AURA_VIDEO_CREATIVES,
  type AuraAdCreative,
  type AuraAdId,
} from '../utils/auraAdScripts';
import {
  buildBeatTimeline,
  decodeBase64ToArrayBuffer,
  drawAvatarVideoFrame,
  estimateBeatDurationsSec,
  findActiveBeatAtTime,
  formatClockSeconds,
  type DecodedBeatAudio,
  type LoadedAdVoicePackage,
  type SynthesizedBeatClip,
} from '../utils/auraAvatarPlayer';
import { getAdjacentCaseStudies } from '../utils/planningLogic';
import { navigateTo } from '../utils/router';
import type { CaseStudy } from '../types/advisory';

interface AuraDentalCaseStudyPageProps {
  study: CaseStudy;
}

interface ExpandableVisual {
  src: string;
  alt: string;
  label: string;
  caption: string;
}

interface FunnelStage {
  step: string;
  title: string;
  visualTag: string;
  shortNote: string;
  artistFocus: string;
  executiveEngine: string;
  commercialOutput: string;
  icon: 'video' | 'filter' | 'globe' | 'sparkles' | 'building';
}

const HERO_KPI_ITEMS = [
  {
    index: '01 · MULTI-STUDIO FOOTPRINT',
    headline: 'NYC · Beverly Hills · Dubai',
    subline: 'Central Park South & Flagship Houses',
  },
  {
    index: '02 · HIGH-TICKET CORE',
    headline: 'Veneers & Digital Smile Design',
    subline: 'Bespoke Cosmetic Architecture',
  },
  {
    index: '03 · GROWTH ENGINE',
    headline: 'Social Authority → Qualified Consultations',
    subline: 'Structured Commercial Pipeline',
  },
];

const STUCK_BULLETS = [
  'Unmonetized social reach without a structured patient conversion path',
  'Fragmented inquiry handling letting high-ticket veneer leads slip away',
  'Principal bottlenecked by daily marketing & clinic administration tasks',
];

const SCALED_BULLETS = [
  'Social media authority funneling directly into high-ticket cosmetic consultations',
  'Digital smile design positioning anchoring bespoke veneer fees upfront',
  'Repeatable multi-studio expansion model scaling across flagship cities',
];

const FUNNEL_STAGES: FunnelStage[] = [
  {
    step: '01',
    title: 'Social Authority & Hook',
    visualTag: 'Top of Funnel',
    shortNote:
      'Face-to-camera @drvictoriadds positioning building immediate clinical prestige—zero discount selling.',
    artistFocus: 'Natural face-to-camera cosmetic education & real smile transformations',
    executiveEngine: 'Differentiated market hooks & luxury cosmetic offer architecture',
    commercialOutput: 'Attracts high-intent aesthetic patients over price shoppers',
    icon: 'video',
  },
  {
    step: '02',
    title: 'Qualification & DM Sales Structure',
    visualTag: 'Inquiry Triage',
    shortNote:
      'Guided social inquiry structure filtering bargain shoppers out before reaching the studio calendar.',
    artistFocus: 'Zero personal hours lost answering unqualified fee DMs',
    executiveEngine: 'Concierge qualification sequence & investment pre-framing',
    commercialOutput: 'Consultation calendar protected for aligned veneer buyers',
    icon: 'filter',
  },
  {
    step: '03',
    title: 'Luxury Digital Hub',
    visualTag: 'Trust Hub',
    shortNote:
      'Prestigiously structured veytsmandds.com digital home reinforcing bespoke fees before contact.',
    artistFocus: 'Curated porcelain veneer gallery & flagship studio philosophy',
    executiveEngine: 'Buyer-psychology narrative converting digital authority to consults',
    commercialOutput: 'Eliminates fee comparison before the patient steps inside',
    icon: 'globe',
  },
  {
    step: '04',
    title: 'Pre-Sold Smile Design Consult',
    visualTag: 'Deal Closing',
    shortNote:
      'AI-assisted digital smile preview giving patients visual certainty to close bespoke veneer cases.',
    artistFocus: 'Facial-harmony diagnosis, ceramic shade artistry & in-room trust',
    executiveEngine: 'Value-led consultation structure protecting full-case margins',
    commercialOutput: 'Consistent high-ticket acceptance without awkward discounting',
    icon: 'sparkles',
  },
  {
    step: '05',
    title: 'Multi-Studio Replication',
    visualTag: 'Studio Scale',
    shortNote:
      'Central Park South, Beverly Hills & Dubai studio model attracting elite specialists & overflow demand.',
    artistFocus: 'Setting flagship aesthetic & clinical standards across every city',
    executiveEngine: 'Multi-market brand demand routing & studio expansion structure',
    commercialOutput: 'Repeatable flagship studio footprint across global luxury markets',
    icon: 'building',
  },
];

function StageIcon({
  icon,
  active,
}: {
  icon: FunnelStage['icon'];
  active: boolean;
}) {
  const cls = `h-4 w-4 ${active ? 'text-[#C5AA7A]' : 'text-[#7B6239]'}`;
  switch (icon) {
    case 'video':
      return <Video className={cls} aria-hidden="true" />;
    case 'filter':
      return <Filter className={cls} aria-hidden="true" />;
    case 'globe':
      return <Globe className={cls} aria-hidden="true" />;
    case 'sparkles':
      return <Sparkles className={cls} aria-hidden="true" />;
    case 'building':
      return <Building2 className={cls} aria-hidden="true" />;
  }
}

export function AuraDentalCaseStudyPage({ study }: AuraDentalCaseStudyPageProps) {
  const { next } = getAdjacentCaseStudies(study.slug, CASE_STUDIES);
  const [activeStageIdx, setActiveStageIdx] = useState<number>(0);
  const [activeAdId, setActiveAdId] = useState<AuraAdId>('smile');
  const [isPlayingPreview, setIsPlayingPreview] = useState<boolean>(false);
  const [isLoadingVoice, setIsLoadingVoice] = useState<boolean>(false);
  const [isMuted, setIsMuted] = useState<boolean>(false);
  const [voiceError, setVoiceError] = useState<string | null>(null);
  const [voiceNotice, setVoiceNotice] = useState<string | null>(null);
  const [activeBeatIdx, setActiveBeatIdx] = useState<number>(0);
  const [playbackTimeSec, setPlaybackTimeSec] = useState<number>(0);
  const [playbackTotalSec, setPlaybackTotalSec] = useState<number>(0);
  const [expanded, setExpanded] = useState<ExpandableVisual | null>(null);

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const gainNodeRef = useRef<GainNode | null>(null);
  const analyserNodeRef = useRef<AnalyserNode | null>(null);
  const activeSourcesRef = useRef<AudioBufferSourceNode[]>([]);
  const voiceCacheRef = useRef<Map<AuraAdId, LoadedAdVoicePackage>>(new Map());
  const imageCacheRef = useRef<Map<string, HTMLImageElement>>(new Map());
  const rafRef = useRef<number | null>(null);
  const playRequestTokenRef = useRef<number>(0);
  const playbackBaseOffsetRef = useRef<number>(0);
  const playbackStartedAtAudioTimeRef = useRef<number>(0);
  const playbackStartedWallMsRef = useRef<number>(0);
  const activePackageRef = useRef<LoadedAdVoicePackage | null>(null);
  const isPlayingRef = useRef<boolean>(false);
  const isMutedRef = useRef<boolean>(false);
  const lastUiSyncMsRef = useRef<number>(0);

  const activeStage = FUNNEL_STAGES[activeStageIdx] ?? FUNNEL_STAGES[0];
  const activeAd =
    AURA_VIDEO_CREATIVES.find((item) => item.id === activeAdId) ?? AURA_VIDEO_CREATIVES[0];
  const activeAdRef = useRef<AuraAdCreative>(activeAd);
  activeAdRef.current = activeAd;

  useEffect(() => {
    if (!expanded) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setExpanded(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [expanded]);

  const stopSpeechNarration = () => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      try {
        window.speechSynthesis.cancel();
      } catch {
        // Ignore speechSynthesis teardown errors
      }
    }
  };

  const speakRemainingBeats = (pkg: LoadedAdVoicePackage, startBeatIdx: number) => {
    if (
      isMutedRef.current ||
      typeof window === 'undefined' ||
      !('speechSynthesis' in window) ||
      typeof SpeechSynthesisUtterance === 'undefined'
    ) {
      return;
    }
    try {
      window.speechSynthesis.cancel();
      const voices = window.speechSynthesis.getVoices();
      const preferredVoice = voices.find(
        (v) => v.lang.startsWith('en') && /samantha|victoria|karen|google us english|natural/i.test(v.name)
      ) ?? voices.find((v) => v.lang.startsWith('en'));

      for (let i = Math.max(0, startBeatIdx); i < pkg.clips.length; i += 1) {
        const utter = new SpeechSynthesisUtterance(pkg.clips[i].spokenScript);
        utter.lang = 'en-US';
        utter.rate = 0.96;
        if (preferredVoice) utter.voice = preferredVoice;
        window.speechSynthesis.speak(utter);
      }
    } catch {
      // SpeechSynthesis unavailable in environment; silent visual walkthrough continues cleanly
    }
  };

  const stopAudioNodesOnly = () => {
    stopSpeechNarration();
    if (rafRef.current !== null) {
      window.cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    for (const srcNode of activeSourcesRef.current) {
      try {
        srcNode.onended = null;
        srcNode.stop();
        srcNode.disconnect();
      } catch {
        // Ignore already-stopped AudioBufferSourceNode
      }
    }
    activeSourcesRef.current = [];
  };

  const stopPlaybackGraph = (resetToStart: boolean) => {
    stopAudioNodesOnly();
    isPlayingRef.current = false;
    setIsPlayingPreview(false);
    if (videoRef.current) {
      videoRef.current.pause();
      if (resetToStart) {
        videoRef.current.srcObject = null;
      }
    }
    if (resetToStart) {
      playbackBaseOffsetRef.current = 0;
      setPlaybackTimeSec(0);
      setActiveBeatIdx(0);
    }
  };

  useEffect(() => {
    return () => {
      playRequestTokenRef.current += 1;
      stopPlaybackGraph(true);
      if (streamRef.current) {
        for (const track of streamRef.current.getTracks()) {
          track.stop();
        }
        streamRef.current = null;
      }
      if (audioCtxRef.current && audioCtxRef.current.state !== 'closed') {
        void audioCtxRef.current.close().catch(() => {});
      }
    };
  }, []);

  const ensureAudioGraph = () => {
    if (!audioCtxRef.current || audioCtxRef.current.state === 'closed') {
      const AudioContextCtor =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      const ctx = new AudioContextCtor();
      const gainNode = ctx.createGain();
      gainNode.gain.value = isMutedRef.current ? 0 : 1;
      const analyserNode = ctx.createAnalyser();
      analyserNode.fftSize = 256;
      analyserNode.connect(gainNode);
      gainNode.connect(ctx.destination);
      audioCtxRef.current = ctx;
      gainNodeRef.current = gainNode;
      analyserNodeRef.current = analyserNode;
    }

    if (audioCtxRef.current.state === 'suspended') {
      void audioCtxRef.current.resume().catch(() => {});
    }

    return {
      ctx: audioCtxRef.current,
      analyserNode: analyserNodeRef.current!,
      gainNode: gainNodeRef.current!,
    };
  };

  const preloadSceneImages = async (ad: AuraAdCreative) => {
    const urls = Array.from(
      new Set([ad.posterSrc, ...ad.beats.map((b) => b.sceneImageSrc)])
    );
    await Promise.all(
      urls.map(
        (src) =>
          new Promise<void>((resolve) => {
            const cached = imageCacheRef.current.get(src);
            if (cached && cached.complete && cached.naturalWidth > 0) {
              resolve();
              return;
            }
            const img = new Image();
            img.referrerPolicy = 'no-referrer';
            img.onload = () => resolve();
            img.onerror = () => resolve();
            img.src = src;
            imageCacheRef.current.set(src, img);
          })
      )
    );
  };

  const loadVoicePackage = async (
    ad: AuraAdCreative,
    ctx: AudioContext
  ): Promise<LoadedAdVoicePackage> => {
    const cached = voiceCacheRef.current.get(ad.id);
    if (cached) {
      return cached;
    }

    const response = await fetch('/api/aura-ad-voice', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ adId: ad.id }),
    });

    const payload = (await response.json().catch(() => null)) as
      | { adId?: string; clips?: SynthesizedBeatClip[]; voiceNotice?: string; error?: string }
      | null;

    if (!response.ok || !payload?.clips) {
      throw new Error(
        payload?.error || `Voice synthesis failed (HTTP ${response.status}).`
      );
    }

    if (payload.clips.length === 0) {
      setVoiceNotice(
        payload.voiceNotice ?? 'Playing multi-studio walkthrough with browser narration.'
      );
      const estimatedDurations = estimateBeatDurationsSec(
        ad.beats.map((b) => b.spokenScript)
      );
      const timeline = buildBeatTimeline(estimatedDurations);
      const fallbackClips: DecodedBeatAudio[] = ad.beats.map((beat, idx) => ({
        id: beat.id,
        label: beat.label,
        spokenScript: beat.spokenScript,
        buffer: null,
        startSec: timeline[idx].startSec,
        endSec: timeline[idx].endSec,
        durationSec: timeline[idx].durationSec,
      }));
      const pkg: LoadedAdVoicePackage = {
        adId: ad.id,
        clips: fallbackClips,
        totalDurationSec: timeline[timeline.length - 1]?.endSec ?? 30,
        usedFallbackVoice: true,
      };
      voiceCacheRef.current.set(ad.id, pkg);
      return pkg;
    }

    if (payload.clips.length !== ad.beats.length) {
      throw new Error('Incomplete voice clips returned by studio voice service.');
    }

    setVoiceNotice(null);
    const decodedBuffers = await Promise.all(
      payload.clips.map(async (clip) => {
        const bufferCopy = decodeBase64ToArrayBuffer(clip.audioBase64);
        return ctx.decodeAudioData(bufferCopy);
      })
    );

    const timeline = buildBeatTimeline(decodedBuffers.map((buf) => buf.duration));
    const clips: DecodedBeatAudio[] = payload.clips.map((clip, idx) => ({
      id: clip.id,
      label: clip.label,
      spokenScript: clip.spokenScript,
      buffer: decodedBuffers[idx],
      startSec: timeline[idx].startSec,
      endSec: timeline[idx].endSec,
      durationSec: timeline[idx].durationSec,
    }));

    const pkg: LoadedAdVoicePackage = {
      adId: ad.id,
      clips,
      totalDurationSec: timeline[timeline.length - 1]?.endSec ?? 0,
      usedFallbackVoice: false,
    };
    voiceCacheRef.current.set(ad.id, pkg);
    return pkg;
  };

  const ensureCanvasStreamOnVideo = () => {
    if (!canvasRef.current) {
      const canvas = document.createElement('canvas');
      canvas.width = 540;
      canvas.height = 960;
      canvasRef.current = canvas;
    }
    const canvas = canvasRef.current;
    const videoEl = videoRef.current;
    if (!videoEl) return null;

    if (videoEl.hasAttribute('src')) {
      videoEl.removeAttribute('src');
    }
    if (!streamRef.current && typeof canvas.captureStream === 'function') {
      streamRef.current = canvas.captureStream(30);
    }
    if (streamRef.current && videoEl.srcObject !== streamRef.current) {
      videoEl.srcObject = streamRef.current;
    }
    return canvas;
  };

  const renderCanvasForTime = (
    ad: AuraAdCreative,
    pkg: LoadedAdVoicePackage,
    elapsedSec: number,
    voiceEnergy: number,
    isPlayingNow: boolean
  ) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx2d = canvas.getContext('2d');
    if (!ctx2d) return;

    const timeline = pkg.clips.map((c, index) => ({
      index,
      startSec: c.startSec,
      endSec: c.endSec,
      durationSec: c.durationSec,
    }));
    const beatIndex = findActiveBeatAtTime(timeline, elapsedSec);
    const clip = pkg.clips[beatIndex] ?? pkg.clips[0];
    const beat = ad.beats[beatIndex] ?? ad.beats[0];
    const beatProgress =
      clip && clip.durationSec > 0
        ? Math.max(0, Math.min(1, (elapsedSec - clip.startSec) / clip.durationSec))
        : 0;

    drawAvatarVideoFrame({
      ctx: ctx2d,
      width: canvas.width,
      height: canvas.height,
      sceneImg: imageCacheRef.current.get(beat.sceneImageSrc),
      avatarImg: imageCacheRef.current.get(ad.posterSrc),
      beatIndex,
      beatProgress,
      voiceEnergy,
      beatLabel: beat.label,
      elapsedSec,
      isPlaying: isPlayingNow,
    });
  };

  const startTalkingPlayback = async (
    targetAd: AuraAdCreative,
    startBeatIdx?: number,
    resumeFromOffsetSec?: number
  ) => {
    const reqToken = ++playRequestTokenRef.current;
    setVoiceError(null);

    const { ctx, analyserNode } = ensureAudioGraph();
    stopAudioNodesOnly();

    if (!voiceCacheRef.current.has(targetAd.id)) {
      setIsLoadingVoice(true);
    }

    try {
      const [pkg] = await Promise.all([
        loadVoicePackage(targetAd, ctx),
        preloadSceneImages(targetAd),
      ]);

      if (playRequestTokenRef.current !== reqToken) {
        return;
      }

      setIsLoadingVoice(false);
      activePackageRef.current = pkg;
      setPlaybackTotalSec(pkg.totalDurationSec);

      const initialOffset =
        typeof startBeatIdx === 'number'
          ? (startBeatIdx === 0 ? 0 : (pkg.clips[startBeatIdx]?.startSec ?? 0) + 0.01)
          : Math.max(0, Math.min(resumeFromOffsetSec ?? 0, Math.max(0, pkg.totalDurationSec - 0.05)));

      const startAtAudioTime = ctx.currentTime + 0.03;
      const startWallMs = performance.now();
      const scheduledNodes: AudioBufferSourceNode[] = [];

      for (const clip of pkg.clips) {
        if (!clip.buffer || clip.endSec <= initialOffset + 0.01) continue;
        const source = ctx.createBufferSource();
        source.buffer = clip.buffer;
        source.connect(analyserNode);

        if (initialOffset > clip.startSec) {
          const innerOffset = initialOffset - clip.startSec;
          source.start(startAtAudioTime, innerOffset);
        } else {
          const delay = clip.startSec - initialOffset;
          source.start(startAtAudioTime + delay, 0);
        }
        scheduledNodes.push(source);
      }

      activeSourcesRef.current = scheduledNodes;
      playbackBaseOffsetRef.current = initialOffset;
      playbackStartedAtAudioTimeRef.current = startAtAudioTime;
      playbackStartedWallMsRef.current = startWallMs;
      isPlayingRef.current = true;
      setIsPlayingPreview(true);
      setPlaybackTimeSec(initialOffset);

      const initialBeat = findActiveBeatAtTime(
        pkg.clips.map((c, index) => ({
          index,
          startSec: c.startSec,
          endSec: c.endSec,
          durationSec: c.durationSec,
        })),
        initialOffset
      );
      setActiveBeatIdx(initialBeat);

      if (pkg.usedFallbackVoice) {
        speakRemainingBeats(pkg, initialBeat);
      }

      ensureCanvasStreamOnVideo();
      renderCanvasForTime(targetAd, pkg, initialOffset, 0.35, true);

      if (videoRef.current) {
        void videoRef.current.play().catch(() => {});
      }

      const sampleBuffer = new Uint8Array(analyserNode.frequencyBinCount);

      const tickFrame = (nowMs: number) => {
        if (!isPlayingRef.current || playRequestTokenRef.current !== reqToken) {
          return;
        }

        const audioDelta = Math.max(0, ctx.currentTime - playbackStartedAtAudioTimeRef.current);
        const wallDelta = Math.max(0, (nowMs - playbackStartedWallMsRef.current) / 1000);
        const useAudioClock = !pkg.usedFallbackVoice && ctx.state === 'running' && audioDelta > 0.02;
        const elapsedSec = Math.max(
          playbackBaseOffsetRef.current,
          playbackBaseOffsetRef.current + (useAudioClock ? audioDelta : wallDelta)
        );

        if (elapsedSec >= pkg.totalDurationSec) {
          stopAudioNodesOnly();
          isPlayingRef.current = false;
          playbackBaseOffsetRef.current = 0;
          setIsPlayingPreview(false);
          setActiveBeatIdx(0);
          setPlaybackTimeSec(0);
          renderCanvasForTime(activeAdRef.current, pkg, 0, 0, false);
          if (videoRef.current) {
            videoRef.current.pause();
          }
          return;
        }

        let voiceEnergy = 0.28 + 0.5 * Math.abs(Math.sin(elapsedSec * 7.8));
        if (!pkg.usedFallbackVoice) {
          analyserNode.getByteTimeDomainData(sampleBuffer);
          let sumSq = 0;
          for (let i = 0; i < sampleBuffer.length; i += 1) {
            const normalized = (sampleBuffer[i] - 128) / 128;
            sumSq += normalized * normalized;
          }
          const rms = Math.sqrt(sumSq / sampleBuffer.length);
          if (rms > 0.005) {
            voiceEnergy = Math.min(1, rms * 4.2);
          }
        }

        renderCanvasForTime(activeAdRef.current, pkg, elapsedSec, voiceEnergy, true);

        const currentBeat = findActiveBeatAtTime(
          pkg.clips.map((c, index) => ({
            index,
            startSec: c.startSec,
            endSec: c.endSec,
            durationSec: c.durationSec,
          })),
          elapsedSec
        );
        setActiveBeatIdx((prev) => (prev === currentBeat ? prev : currentBeat));

        if (nowMs - lastUiSyncMsRef.current >= 120) {
          lastUiSyncMsRef.current = nowMs;
          setPlaybackTimeSec(elapsedSec);
        }

        rafRef.current = window.requestAnimationFrame(tickFrame);
      };

      rafRef.current = window.requestAnimationFrame(tickFrame);
    } catch (error: unknown) {
      if (playRequestTokenRef.current !== reqToken) return;
      setIsLoadingVoice(false);
      isPlayingRef.current = false;
      setIsPlayingPreview(false);
      setVoiceError(
        error instanceof Error ? error.message : 'Unable to play synthesized avatar voiceover.'
      );
    }
  };

  const handlePauseTalkingPlayback = () => {
    const ctx = audioCtxRef.current;
    const pkg = activePackageRef.current;
    let pausedAt = playbackBaseOffsetRef.current;
    if (ctx && isPlayingRef.current) {
      const audioDelta = Math.max(0, ctx.currentTime - playbackStartedAtAudioTimeRef.current);
      const wallDelta = Math.max(0, (performance.now() - playbackStartedWallMsRef.current) / 1000);
      const delta = !pkg?.usedFallbackVoice && ctx.state === 'running' && audioDelta > 0.02 ? audioDelta : wallDelta;
      pausedAt = Math.max(0, playbackBaseOffsetRef.current + delta);
    }
    stopAudioNodesOnly();
    isPlayingRef.current = false;
    playbackBaseOffsetRef.current = pausedAt;
    setPlaybackTimeSec(pausedAt);
    setIsPlayingPreview(false);
    if (pkg) {
      renderCanvasForTime(activeAd, pkg, pausedAt, 0, false);
    }
    if (videoRef.current) {
      videoRef.current.pause();
    }
  };

  const handleAdSwitch = (id: AuraAdId) => {
    playRequestTokenRef.current += 1;
    stopPlaybackGraph(true);
    activePackageRef.current = null;
    setIsLoadingVoice(false);
    setVoiceError(null);
    setVoiceNotice(null);
    setPlaybackTotalSec(0);
    setPlaybackTimeSec(0);
    setActiveBeatIdx(0);
    if (videoRef.current) {
      videoRef.current.pause();
      videoRef.current.removeAttribute('src');
      videoRef.current.srcObject = null;
      videoRef.current.load();
    }
    setActiveAdId(id);
  };

  const handleTogglePlay = () => {
    if (activeAd.videoSrc && videoRef.current) {
      const videoEl = videoRef.current;
      if (videoEl.srcObject) {
        videoEl.srcObject = null;
      }
      videoEl.muted = isMutedRef.current;
      if (videoEl.paused || videoEl.ended) {
        if (videoEl.ended) {
          videoEl.currentTime = 0;
        }
        void videoEl.play().catch((err: unknown) => {
          setVoiceError(
            err instanceof Error ? err.message : 'Unable to start video playback.'
          );
        });
      } else {
        videoEl.pause();
      }
      return;
    }

    if (isLoadingVoice) return;
    if (isPlayingRef.current) {
      handlePauseTalkingPlayback();
    } else {
      void startTalkingPlayback(activeAd, undefined, playbackBaseOffsetRef.current);
    }
  };

  const handleToggleMute = () => {
    const nextMuted = !isMutedRef.current;
    isMutedRef.current = nextMuted;
    setIsMuted(nextMuted);
    if (activeAd.videoSrc && videoRef.current) {
      videoRef.current.muted = nextMuted;
    }
    if (gainNodeRef.current && audioCtxRef.current) {
      gainNodeRef.current.gain.setValueAtTime(
        nextMuted ? 0 : 1,
        audioCtxRef.current.currentTime
      );
    }
    if (activePackageRef.current?.usedFallbackVoice) {
      if (nextMuted) {
        stopSpeechNarration();
      } else if (isPlayingRef.current) {
        speakRemainingBeats(activePackageRef.current, activeBeatIdx);
      }
    }
  };

  const handleSelectBeat = (idx: number) => {
    setActiveBeatIdx(idx);
    if (activeAd.videoSrc && videoRef.current) {
      const videoEl = videoRef.current;
      if (videoEl.srcObject) {
        videoEl.srcObject = null;
      }
      videoEl.muted = isMutedRef.current;
      const total = Number.isFinite(videoEl.duration) && videoEl.duration > 0 ? videoEl.duration : 80;
      const ratios = [0, 0.26, 0.78];
      videoEl.currentTime = total * (ratios[idx] ?? 0);
      void videoEl.play().catch(() => {});
      return;
    }
    void startTalkingPlayback(activeAd, idx);
  };

  const handleNativeLoadedMetadata = () => {
    if (!activeAd.videoSrc || !videoRef.current) return;
    const dur = videoRef.current.duration;
    if (Number.isFinite(dur) && dur > 0) {
      setPlaybackTotalSec(dur);
    }
  };

  const handleNativeTimeUpdate = () => {
    if (!activeAd.videoSrc || !videoRef.current) return;
    const videoEl = videoRef.current;
    const current = videoEl.currentTime;
    const dur = Number.isFinite(videoEl.duration) && videoEl.duration > 0 ? videoEl.duration : 0;
    setPlaybackTimeSec(current);
    if (dur > 0) {
      setPlaybackTotalSec(dur);
      const ratio = current / dur;
      const nextBeat = ratio < 0.25 ? 0 : ratio < 0.78 ? 1 : 2;
      setActiveBeatIdx((prev) => (prev === nextBeat ? prev : nextBeat));
    }
  };

  const handleNav = (e: React.MouseEvent<HTMLAnchorElement>, target: string) => {
    e.preventDefault();
    navigateTo(target);
  };

  return (
    <main className="bg-[#F6F5F1] text-[#111214]">
      {/* 1. Full-Width Commercial Hero Banner */}
      <section className="border-b border-[#D9D6CE] bg-[#111214]">
        <div className="relative min-h-[480px] w-full overflow-hidden sm:min-h-[540px] lg:min-h-[580px]">
          {/* SWAP WITH REAL PHOTO/ASSET: Dr. Victoria Rose Veytsman inside Cosmetic Dental Studios flagship reception */}
          <img
            src="/assets/aistudio/64564746_6160e04e.webp"
            alt="Dr. Victoria Rose Veytsman standing inside the Cosmetic Dental Studios reception featuring fluted timber concierge desk, honed white marble flooring, and frosted clinical glass"
            width={1500}
            height={1125}
            fetchPriority="high"
            decoding="async"
            referrerPolicy="no-referrer"
            className="absolute inset-0 h-full w-full object-cover object-[50%_30%]"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-[#111214]/94 via-[#111214]/58 to-[#111214]/30"
            aria-hidden="true"
          />

          <div className="relative z-10 mx-auto flex min-h-[480px] max-w-6xl flex-col justify-between px-6 py-10 sm:min-h-[540px] lg:min-h-[580px] lg:px-8 lg:py-14">
            <a
              href="/work"
              onClick={(e) => handleNav(e, '/work')}
              className="inline-flex w-fit items-center gap-2 text-xs font-medium tracking-wide text-[#E7E3DA] transition-colors hover:text-white"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Back to All Ventures</span>
            </a>

            <div className="max-w-3xl">
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#D2B483]">
                DR. VICTORIA ROSE VEYTSMAN · LUXURY AESTHETIC AUTHORITY
              </p>

              <h1 className="mt-4 font-serif text-[clamp(2.35rem,4.8vw,3.9rem)] font-medium leading-[1.06] tracking-[-0.025em] text-white">
                Cosmetic Dental Studios
              </h1>

              <p className="mt-4 max-w-2xl text-base leading-[1.6] text-[#ECEAE3] sm:text-xl">
                Scaling personal clinical authority into a high-ticket, multi-studio commercial ecosystem across New York, Beverly Hills &amp; Dubai.
              </p>
            </div>
          </div>
        </div>

        {/* 3-Cell Horizontal Commercial Structure Strip Docked at Bottom of Hero */}
        <div className="border-t border-[#2A2B2E] bg-white">
          <dl className="mx-auto grid max-w-6xl grid-cols-1 divide-y divide-[#D9D6CE] sm:grid-cols-3 sm:divide-x sm:divide-y-0">
            {HERO_KPI_ITEMS.map((item) => (
              <div key={item.index} className="px-6 py-6 lg:px-8">
                <dt className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#7B6239]">
                  {item.index}
                </dt>
                <dd className="mt-2 font-serif text-xl font-medium tracking-tight text-[#111214]">
                  {item.headline}
                </dd>
                <dd className="mt-1 text-xs text-[#4E4C47]">{item.subline}</dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Understated Authority Reference Bar */}
        <div className="border-t border-[#D9D6CE] bg-[#F6F5F1]">
          <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-3 lg:px-8">
            <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#4E4C47]">
              Authority Reference · Dr. Victoria Rose Veytsman
            </span>
            <div className="flex flex-wrap items-center gap-6">
              <a
                href="https://www.instagram.com/drvictoriadds/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-mono text-xs text-[#111214] transition-colors hover:text-[#7B6239]"
              >
                <span>@drvictoriadds</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-[#7B6239]" aria-hidden="true" />
              </a>
              <a
                href="https://veytsmandds.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-mono text-xs text-[#111214] transition-colors hover:text-[#7B6239]"
              >
                <span>veytsmandds.com</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-[#7B6239]" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Realistic Marketing & Sales Growth Plan (Before vs. After Split) */}
      <section className="border-b border-[#D9D6CE] bg-[#F6F5F1] py-16 lg:py-20">
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 border-b border-[#D9D6CE] pb-6 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#7B6239]">
                Commercial Architecture &amp; Growth Plan
              </p>
              <h2 className="mt-2 font-serif text-[clamp(1.75rem,2.8vw,2.45rem)] font-medium leading-[1.12] tracking-tight text-[#111214]">
                From Single-Studio Ceiling to Multi-Studio Scale
              </h2>
            </div>
            <p className="max-w-md text-sm text-[#4E4C47]">
              Turning organic clinical authority into structured patient demand and repeatable studio expansion.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 items-stretch gap-6 lg:grid-cols-2">
            {/* Left Card: Single-Studio Ceiling */}
            <article className="flex flex-col overflow-hidden border border-[#D9D6CE] bg-white">
              <div className="relative h-64 overflow-hidden border-b border-[#D9D6CE] bg-[#EAE7DF]">
                {/* SWAP WITH REAL PHOTO/ASSET: Boutique single-studio interior before multi-city commercial scaling */}
                <img
                  src="/assets/aistudio/venture_aura_dental_1797530499544_2518f78e.webp"
                  alt="Boutique cosmetic dental consultation room prior to multi-studio commercial expansion"
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover object-center grayscale-[35%] contrast-[0.95]"
                />
              </div>
              <div className="flex flex-1 flex-col justify-between p-6 sm:p-8">
                <div>
                  <div className="flex items-center justify-between gap-4 border-b border-[#D9D6CE] pb-4">
                    <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#4E4C47]">
                      BEFORE · SINGLE-STUDIO CEILING
                    </span>
                    <span className="font-mono text-xs tabular-nums text-[#7B6239]">
                      Capacity Bottleneck
                    </span>
                  </div>
                  <ul className="mt-6 space-y-4">
                    {STUCK_BULLETS.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-3 text-[15px] text-[#4E4C47]">
                        <span className="mt-1 inline-flex h-5 w-5 shrink-0 items-center justify-center border border-[#D9D6CE] bg-[#F6F5F1] text-[#4E4C47]">
                          <Minus className="h-3 w-3" aria-hidden="true" />
                        </span>
                        <span className="leading-snug">{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </article>

            {/* Right Card: Multi-Studio Authority Ecosystem */}
            <article className="flex flex-col overflow-hidden border border-[#111214] bg-[#111214] text-white">
              <div className="relative h-64 overflow-hidden border-b border-[#2A2B2E] bg-[#18191C]">
                {/* SWAP WITH REAL PHOTO/ASSET: Dr. Victoria Rose Veytsman inside her flagship Central Park South studio */}
                <img
                  src="/assets/aistudio/56456456_28b3b8cf.webp"
                  alt="Dr. Victoria Rose Veytsman standing in black studio scrubs inside her sunlit Cosmetic Dental Studios flagship operatory"
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover object-[50%_22%]"
                />
              </div>
              <div className="flex flex-1 flex-col justify-between p-6 sm:p-8">
                <div>
                  <div className="flex items-center justify-between gap-4 border-b border-[#2A2B2E] pb-4">
                    <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#C5AA7A]">
                      AFTER · MULTI-STUDIO AUTHORITY ECOSYSTEM
                    </span>
                    <span className="font-mono text-xs tabular-nums text-[#C5AA7A]">
                      Flagship Replication
                    </span>
                  </div>
                  <ul className="mt-6 space-y-4">
                    {SCALED_BULLETS.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-3 text-[15px] text-[#ECEAE3]">
                        <span className="mt-1 inline-flex h-5 w-5 shrink-0 items-center justify-center border border-[#A68A5B] bg-[#A68A5B] text-[#111214]">
                          <Check className="h-3 w-3" aria-hidden="true" />
                        </span>
                        <span className="leading-snug">{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* 3. Visual Sales Funnel & Commercial Roadmap */}
      <section className="border-b border-[#D9D6CE] bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 border-b border-[#D9D6CE] pb-6 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#7B6239]">
                End-to-End Revenue Architecture
              </p>
              <h2 className="mt-2 font-serif text-[clamp(1.75rem,2.8vw,2.45rem)] font-medium leading-[1.12] tracking-tight text-[#111214]">
                5-Stage Authority-to-Close Commercial Roadmap
              </h2>
            </div>
            <p className="max-w-sm text-xs leading-relaxed text-[#4E4C47]">
              Select any stage below to inspect how personal authority feeds high-ticket veneer case acceptance and multi-studio replication.
            </p>
          </div>

          {/* 5-Step Connected Horizontal Flowchart on Desktop / Vertical on Mobile */}
          <div className="mt-8 grid grid-cols-1 gap-3 lg:grid-cols-5 lg:gap-4">
            {FUNNEL_STAGES.map((stage, idx) => {
              const isActive = idx === activeStageIdx;
              return (
                <div key={stage.step} className="relative flex flex-col lg:flex-row lg:items-stretch">
                  <button
                    type="button"
                    onClick={() => setActiveStageIdx(idx)}
                    onMouseEnter={() => setActiveStageIdx(idx)}
                    aria-pressed={isActive}
                    className={`flex min-h-[138px] w-full flex-col justify-between border p-5 text-left transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A68A5B] ${
                      isActive
                        ? 'border-[#111214] bg-[#111214] text-white'
                        : 'border-[#D9D6CE] bg-[#F6F5F1] text-[#111214] hover:border-[#A68A5B]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`font-mono text-xs font-medium tabular-nums ${
                          isActive ? 'text-[#C5AA7A]' : 'text-[#7B6239]'
                        }`}
                      >
                        {stage.step}
                      </span>
                      <StageIcon icon={stage.icon} active={isActive} />
                    </div>

                    <div className="mt-4">
                      <p
                        className={`font-mono text-[10px] uppercase tracking-[0.12em] ${
                          isActive ? 'text-[#C5AA7A]' : 'text-[#4E4C47]'
                        }`}
                      >
                        {stage.visualTag}
                      </p>
                      <h3
                        className={`mt-1.5 font-serif text-base font-medium leading-snug ${
                          isActive ? 'text-white' : 'text-[#111214]'
                        }`}
                      >
                        {stage.title}
                      </h3>
                    </div>
                  </button>

                  {idx < FUNNEL_STAGES.length - 1 && (
                    <div
                      className="flex items-center justify-center py-1 text-[#A68A5B] lg:px-1 lg:py-0"
                      aria-hidden="true"
                    >
                      <ChevronRight className="h-4 w-4 rotate-90 lg:rotate-0" />
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Interactive Selected Stage Inspection Card */}
          <div
            aria-live="polite"
            className="mt-6 border border-[#D9D6CE] bg-[#F6F5F1] p-6 lg:p-8"
          >
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-5">
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#7B6239]">
                  Stage {activeStage.step} · {activeStage.visualTag}
                </p>
                <h3 className="mt-2 font-serif text-2xl font-medium text-[#111214]">
                  {activeStage.title}
                </h3>
                <p className="mt-2 text-[15px] leading-relaxed text-[#4E4C47]">
                  {activeStage.shortNote}
                </p>
              </div>

              <div className="grid grid-cols-1 gap-px border border-[#D9D6CE] bg-[#D9D6CE] sm:grid-cols-3 lg:col-span-7">
                <div className="bg-white p-4">
                  <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#7B6239]">
                    Dentist Seat
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#111214]">
                    {activeStage.artistFocus}
                  </p>
                </div>
                <div className="bg-white p-4">
                  <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#7B6239]">
                    Executive Direction
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#111214]">
                    {activeStage.executiveEngine}
                  </p>
                </div>
                <div className="bg-[#111214] p-4 text-white">
                  <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#C5AA7A]">
                    Commercial Outcome
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#ECEAE3]">
                    {activeStage.commercialOutput}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Real Video Ad Creative & On-Camera Authority Showcase */}
      <section className="scroll-mt-24 border-b border-[#2A2B2E] bg-[#111214] py-16 text-white lg:py-20">
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 border-b border-[#2A2B2E] pb-6 lg:flex-row lg:items-end">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#C5AA7A]">
                On-Camera Authority &amp; Acquisition Creative
              </p>
              <h2 className="mt-2 font-serif text-[clamp(1.75rem,2.8vw,2.45rem)] font-medium leading-[1.12] text-white">
                Video Ad Structure Built to Pre-Sell
              </h2>
            </div>

            {/* Clean Segmented Switcher Between Patient & Partner Suite Creative */}
            <div
              role="tablist"
              aria-label="Select video creative format"
              className="flex shrink-0 flex-col border border-[#2E3035] bg-[#18191C] p-1 sm:inline-flex sm:flex-row sm:flex-nowrap"
            >
              {AURA_VIDEO_CREATIVES.map((item) => {
                const selected = item.id === activeAd.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => handleAdSwitch(item.id)}
                    className={`min-h-[40px] shrink-0 px-4 py-2 text-xs font-medium whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A68A5B] ${
                      selected
                        ? 'bg-[#A68A5B] text-[#111214]'
                        : 'text-[#D8D4CA] hover:text-white'
                    }`}
                  >
                    {item.tabLabel}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            {/* Left Side: Realistic Vertical 9:16 Talking-Avatar Video Frame */}
            <div className="lg:col-span-5">
              <div className="mx-auto max-w-[320px] border border-[#2E3035] bg-[#18191C] p-3">
                <div className="relative aspect-[9/16] w-full overflow-hidden bg-[#0D0E10]">
                  {/* SWAP WITH REAL PHOTO/ASSET: @drvictoriadds real Reel MP4 on Ad 01; Ad 02 streams voice-reactive studio walkthrough */}
                  <video
                    ref={videoRef}
                    src={activeAd.videoSrc}
                    poster={activeAd.videoSrc ? undefined : activeAd.posterSrc}
                    preload="metadata"
                    muted={activeAd.videoSrc ? isMuted : true}
                    playsInline
                    onLoadedMetadata={handleNativeLoadedMetadata}
                    onTimeUpdate={handleNativeTimeUpdate}
                    onPlay={() => {
                      if (activeAd.videoSrc) setIsPlayingPreview(true);
                    }}
                    onPause={() => {
                      if (activeAd.videoSrc) setIsPlayingPreview(false);
                    }}
                    onEnded={() => {
                      if (activeAd.videoSrc) {
                        setIsPlayingPreview(false);
                        setPlaybackTimeSec(0);
                        setActiveBeatIdx(0);
                      }
                    }}
                    aria-label={activeAd.posterAlt}
                    data-playback-state={
                      isLoadingVoice
                        ? 'loading'
                        : isPlayingPreview
                          ? 'playing'
                          : 'idle'
                    }
                    className="h-full w-full object-cover object-center"
                  />

                  <div
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#111214]/92 via-[#111214]/10 to-[#111214]/50"
                    aria-hidden="true"
                  />

                  {/* Top In-Frame Instagram Reel Handle Header */}
                  <div className="absolute inset-x-0 top-0 flex items-center justify-between px-4 py-3.5 text-[10px] font-mono tracking-[0.08em] text-[#E7E3DA]">
                    <a
                      href={activeAd.handleUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Open ${activeAd.handle} on Instagram`}
                      className="inline-flex items-center gap-1 border border-[#2E3035] bg-[#111214]/80 px-2 py-1 text-[#ECEAE3] backdrop-blur-xs transition-colors hover:border-[#A68A5B] hover:text-white"
                    >
                      <span>{activeAd.handle}</span>
                      <ArrowUpRight className="h-2.5 w-2.5 text-[#C5AA7A]" aria-hidden="true" />
                    </a>
                    <span className="uppercase text-[#C5AA7A]">
                      {isLoadingVoice
                        ? 'Synthesizing Voice'
                        : isPlayingPreview
                          ? activeAd.videoSrc
                            ? 'Playing Reel'
                            : 'Live Voiceover'
                          : activeAd.duration}
                    </span>
                  </div>

                  {/* Center Play Overlay (shown when idle, paused, or synthesizing voice) */}
                  {!isPlayingPreview && (
                    <button
                      type="button"
                      onClick={handleTogglePlay}
                      disabled={isLoadingVoice}
                      aria-label={
                        isLoadingVoice
                          ? `Synthesizing voiceover: ${activeAd.adTitle}`
                          : `Play creative walkthrough: ${activeAd.adTitle}`
                      }
                      className="group absolute top-1/2 left-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center border border-[#A68A5B] bg-[#111214]/85 text-white backdrop-blur-sm transition-colors hover:bg-[#A68A5B] hover:text-[#111214] disabled:cursor-wait disabled:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A68A5B]"
                    >
                      {isLoadingVoice ? (
                        <Loader2 className="h-6 w-6 animate-spin text-[#C5AA7A]" aria-hidden="true" />
                      ) : (
                        <Play className="ml-0.5 h-6 w-6" aria-hidden="true" />
                      )}
                    </button>
                  )}

                  {/* Bottom In-Frame Caption, Progress Bar & Audio Controls */}
                  <div className="absolute inset-x-0 bottom-0 bg-[#111214]/88 px-4 pt-3 pb-4 backdrop-blur-xs">
                    {voiceError ? (
                      <div
                        role="alert"
                        className="mb-3 border border-[#A68A5B] bg-[#1A1314] px-3 py-2 text-[11px] leading-snug text-[#F6E3C6]"
                      >
                        {voiceError}
                      </div>
                    ) : voiceNotice && !activeAd.videoSrc ? (
                      <p className="mb-2 border-l-2 border-[#A68A5B] pl-2 text-[10px] leading-snug text-[#D8D4CA]">
                        {voiceNotice}
                      </p>
                    ) : null}

                    <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#C5AA7A]">
                      {isLoadingVoice
                        ? 'PREPARING STUDIO VOICEOVER…'
                        : isPlayingPreview || playbackTimeSec > 0
                          ? activeAd.beats[activeBeatIdx]?.label
                          : activeAd.objective}
                    </p>
                    <p className="mt-1 font-serif text-base font-medium leading-snug text-white">
                      {activeAd.adTitle}
                    </p>
                    {!activeAd.videoSrc && (isPlayingPreview || playbackTimeSec > 0) && (
                      <p className="mt-2 border-t border-[#2E3035] pt-2 text-[11px] leading-snug text-[#ECEAE3]">
                        &ldquo;{activeAd.beats[activeBeatIdx]?.spokenScript}&rdquo;
                      </p>
                    )}

                    {/* Progress Scrubber Line */}
                    <div
                      className="mt-3 h-1 w-full overflow-hidden bg-[#2E3035]"
                      aria-hidden="true"
                    >
                      <div
                        className="h-full bg-[#A68A5B] transition-[width] duration-150"
                        style={{
                          width:
                            playbackTotalSec > 0
                              ? `${Math.min(100, (playbackTimeSec / playbackTotalSec) * 100)}%`
                              : '0%',
                        }}
                      />
                    </div>

                    {/* Transport Controls */}
                    <div className="mt-2.5 flex items-center justify-between border-t border-[#2E3035] pt-2.5">
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={handleTogglePlay}
                          disabled={isLoadingVoice}
                          aria-label={
                            isPlayingPreview
                              ? `Pause preview: ${activeAd.adTitle}`
                              : `Play preview: ${activeAd.adTitle}`
                          }
                          className="inline-flex h-8 items-center gap-1.5 border border-[#2E3035] bg-[#18191C] px-2.5 font-mono text-[10px] uppercase tracking-[0.1em] text-[#ECEAE3] transition-colors hover:border-[#A68A5B] hover:text-white disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A68A5B]"
                        >
                          {isLoadingVoice ? (
                            <Loader2 className="h-3 w-3 animate-spin" aria-hidden="true" />
                          ) : isPlayingPreview ? (
                            <Pause className="h-3 w-3 text-[#C5AA7A]" aria-hidden="true" />
                          ) : (
                            <Play className="h-3 w-3 text-[#C5AA7A]" aria-hidden="true" />
                          )}
                          <span>
                            {isLoadingVoice
                              ? 'Loading'
                              : isPlayingPreview
                                ? 'Pause'
                                : playbackTimeSec > 0
                                  ? 'Resume'
                                  : 'Play'}
                          </span>
                        </button>

                        <button
                          type="button"
                          onClick={handleToggleMute}
                          aria-label={isMuted ? 'Unmute voiceover' : 'Mute voiceover'}
                          className="inline-flex h-8 w-8 items-center justify-center border border-[#2E3035] bg-[#18191C] text-[#ECEAE3] transition-colors hover:border-[#A68A5B] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A68A5B]"
                        >
                          {isMuted ? (
                            <VolumeX className="h-3.5 w-3.5 text-[#C5AA7A]" aria-hidden="true" />
                          ) : (
                            <Volume2 className="h-3.5 w-3.5 text-[#C5AA7A]" aria-hidden="true" />
                          )}
                        </button>
                      </div>

                      <span className="font-mono text-[10px] tabular-nums tracking-[0.08em] text-[#D8D4CA]">
                        {formatClockSeconds(playbackTimeSec)} /{' '}
                        {playbackTotalSec > 0
                          ? formatClockSeconds(playbackTotalSec)
                          : activeAd.videoSrc
                            ? '1:25'
                            : '0:30'}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Side: 3-Beat Breakdown Cards */}
            <div className="space-y-4 lg:col-span-7">
              <div className="pb-2">
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#C5AA7A]">
                  {activeAd.objective}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[#D8D4CA]">
                  Why direct-to-camera clinical specificity outperforms polished generic ads and discount promotions.{' '}
                  {activeAd.videoSrc
                    ? 'Click any beat below to jump directly to that chapter in the reel.'
                    : 'Click any beat below to hear the live voiceover and avatar cut.'}
                </p>
              </div>

              <div className="space-y-4">
                {activeAd.beats.map((beat, idx) => {
                  const highlighted = isPlayingPreview && idx === activeBeatIdx;
                  return (
                    <button
                      key={beat.label}
                      type="button"
                      onClick={() => handleSelectBeat(idx)}
                      className={`block w-full border p-6 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A68A5B] ${
                        highlighted
                          ? 'border-[#A68A5B] bg-[#1D1E22]'
                          : 'border-[#2A2B2E] bg-[#18191C] hover:border-[#A68A5B]'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-4">
                        <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#C5AA7A]">
                          {beat.label}
                        </p>
                        {highlighted && (
                          <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-white">
                            Playing Beat
                          </span>
                        )}
                      </div>
                      <p className="mt-2 text-[15px] leading-relaxed text-[#ECEAE3]">
                        {beat.line}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Commercial Proof & Expansion Gallery (Asymmetrical 3-Photo Realistic Grid) */}
      <section className="scroll-mt-24 border-b border-[#D9D6CE] bg-[#F6F5F1] py-16 lg:py-20">
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 border-b border-[#D9D6CE] pb-6 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#7B6239]">
                Studio &amp; Production Proof
              </p>
              <h2 className="mt-2 font-serif text-[clamp(1.75rem,2.8vw,2.45rem)] font-medium leading-[1.12] tracking-tight text-[#111214]">
                Flagship Spaces, Authority &amp; Smile Design
              </h2>
            </div>
            <p className="max-w-xs text-xs leading-relaxed text-[#4E4C47]">
              Every touchpoint—multi-city luxury interiors, face-to-camera production, and 3D smile design—justifies bespoke veneer fees.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Image A: Large Left */}
            <figure className="flex flex-col overflow-hidden border border-[#D9D6CE] bg-white lg:col-span-7">
              <button
                type="button"
                onClick={() =>
                  setExpanded({
                    src: '/assets/aistudio/aura_suite_corridor_1797714434068_90708507.webp',
                    alt: 'Luxury flagship multi-studio interior corridor mirroring New York, Beverly Hills and Dubai clinical prestige',
                    label: '01 · Flagship Multi-Studio Architecture',
                    caption:
                      'Studio environments built to reflect Central Park South, Beverly Hills & Dubai luxury prestige.',
                  })
                }
                aria-label="Inspect image: Flagship Multi-Studio Architecture"
                className="group relative block flex-1 overflow-hidden bg-[#EAE7DF] text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A68A5B]"
              >
                {/* SWAP WITH REAL PHOTO/ASSET: Flagship studio architecture matching NYC / Beverly Hills / Dubai locations */}
                <img
                  src="/assets/aistudio/aura_suite_corridor_1797714434068_90708507.webp"
                  alt="Luxury flagship multi-studio interior corridor mirroring New York, Beverly Hills and Dubai clinical prestige"
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="h-80 w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.02] lg:h-full lg:min-h-[520px]"
                />
                <span className="absolute right-4 bottom-4 inline-flex items-center gap-1.5 border border-[#D9D6CE] bg-white/95 px-3 py-1.5 font-mono text-[11px] tracking-[0.06em] text-[#111214] transition-colors group-hover:bg-[#111214] group-hover:text-white">
                  <Expand className="h-3 w-3" aria-hidden="true" />
                  <span>Inspect</span>
                </span>
              </button>
              <figcaption className="border-t border-[#D9D6CE] bg-white px-5 py-4">
                <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#7B6239]">
                  01 · Flagship Multi-Studio Architecture
                </p>
                <p className="mt-1 text-sm text-[#111214]">
                  Studio environments built to reflect Central Park South, Beverly Hills &amp; Dubai luxury prestige.
                </p>
              </figcaption>
            </figure>

            {/* Right Stack: Image B + Image C */}
            <div className="flex flex-col gap-6 lg:col-span-5">
              <figure className="flex flex-col overflow-hidden border border-[#D9D6CE] bg-white">
                <button
                  type="button"
                  onClick={() =>
                    setExpanded({
                      src: '/assets/aistudio/64564746_6160e04e.webp',
                      alt: 'Dr. Victoria Rose Veytsman standing inside the Cosmetic Dental Studios reception lounge',
                      label: '02 · Principal Authority & Patient Trust',
                      caption:
                        'Dr. Victoria Rose Veytsman inside her flagship reception lounge—anchoring @drvictoriadds credibility.',
                    })
                  }
                  aria-label="Inspect image: Principal Authority and Patient Trust"
                  className="group relative block w-full overflow-hidden bg-[#EAE7DF] text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A68A5B]"
                >
                  {/* SWAP WITH REAL PHOTO/ASSET: Real studio portrait of Dr. Victoria Veytsman inside reception */}
                  <img
                    src="/assets/aistudio/64564746_6160e04e.webp"
                    alt="Dr. Victoria Rose Veytsman standing inside the Cosmetic Dental Studios reception lounge"
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className="aspect-[4/3] w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                  />
                  <span className="absolute right-3 bottom-3 inline-flex items-center gap-1 border border-[#D9D6CE] bg-white/95 px-2.5 py-1 font-mono text-[10px] tracking-[0.06em] text-[#111214] transition-colors group-hover:bg-[#111214] group-hover:text-white">
                    <Expand className="h-3 w-3" aria-hidden="true" />
                    <span>View</span>
                  </span>
                </button>
                <figcaption className="border-t border-[#D9D6CE] bg-white px-5 py-4">
                  <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#7B6239]">
                    02 · Principal Authority &amp; Patient Trust
                  </p>
                  <p className="mt-1 text-sm text-[#111214]">
                    Dr. Victoria Rose Veytsman inside her flagship studio—anchoring @drvictoriadds credibility.
                  </p>
                </figcaption>
              </figure>

              <figure className="flex flex-col overflow-hidden border border-[#D9D6CE] bg-white">
                <button
                  type="button"
                  onClick={() =>
                    setExpanded({
                      src: '/assets/aistudio/aura_smile_consultation_1797714434316_af5bb6d8.webp',
                      alt: 'Porcelain veneer shade matching and Digital Smile Design preview during luxury consultation',
                      label: '03 · Digital Smile Design Consultation',
                      caption:
                        'In-chair Digital Smile Design preview linking online authority directly to veneer case closing.',
                    })
                  }
                  aria-label="Inspect image: Digital Smile Design Consultation"
                  className="group relative block w-full overflow-hidden bg-[#EAE7DF] text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A68A5B]"
                >
                  {/* SWAP WITH REAL PHOTO/ASSET: Digital Smile Design & ceramic shade consultation room */}
                  <img
                    src="/assets/aistudio/aura_smile_consultation_1797714434316_af5bb6d8.webp"
                    alt="Porcelain veneer shade matching and Digital Smile Design preview during luxury consultation"
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className="aspect-[4/3] w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                  />
                  <span className="absolute right-3 bottom-3 inline-flex items-center gap-1 border border-[#D9D6CE] bg-white/95 px-2.5 py-1 font-mono text-[10px] tracking-[0.06em] text-[#111214] transition-colors group-hover:bg-[#111214] group-hover:text-white">
                    <Expand className="h-3 w-3" aria-hidden="true" />
                    <span>View</span>
                  </span>
                </button>
                <figcaption className="border-t border-[#D9D6CE] bg-white px-5 py-4">
                  <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#7B6239]">
                    03 · Digital Smile Design Consult
                  </p>
                  <p className="mt-1 text-sm text-[#111214]">
                    In-chair Digital Smile Design preview linking online authority directly to case closing.
                  </p>
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </section>

      {/* 6. The Artist vs. Executive Manager Alignment Strip */}
      <section className="border-b border-[#D9D6CE] bg-white py-14 lg:py-16">
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <div className="grid grid-cols-1 border border-[#D9D6CE] md:grid-cols-2">
            <div className="border-b border-[#D9D6CE] bg-[#F6F5F1] p-7 sm:p-9 md:border-r md:border-b-0">
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#7B6239]">
                THE PRINCIPAL (DR. VEYTSMAN — ARTIST)
              </p>
              <p className="mt-3 font-serif text-xl leading-snug text-[#111214]">
                Clinical artistry, smile transformation excellence, personal brand authority, studio vision.
              </p>
            </div>
            <div className="bg-[#111214] p-7 text-white sm:p-9">
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#C5AA7A]">
                LIFT OFF NEXUS (EXECUTIVE)
              </p>
              <p className="mt-3 font-serif text-xl leading-snug text-white">
                Marketing plan architecture, sales funnel structure, creative hook direction, multi-studio commercial scaling.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Bottom Navigation & Private Inquiry Gate */}
      <section className="bg-[#F6F5F1] py-14 lg:py-16">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-8 px-6 sm:flex-row sm:items-center lg:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-10">
            <a
              href="/work"
              onClick={(e) => handleNav(e, '/work')}
              className="inline-flex items-center gap-2 text-sm font-medium text-[#4E4C47] transition-colors hover:text-[#111214]"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>All Ventures</span>
            </a>

            {next && (
              <div className="border-t border-[#D9D6CE] pt-4 sm:border-t-0 sm:border-l sm:pt-0 sm:pl-10">
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#7B6239]">
                  Next Venture · {next.number}
                </p>
                <a
                  href={next.route}
                  onClick={(e) => handleNav(e, next.route)}
                  className="mt-1 inline-flex items-center gap-2 font-serif text-xl font-medium text-[#111214] transition-colors hover:text-[#7B6239]"
                >
                  <span>Next Venture: {next.name}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            )}
          </div>

          <a
            href="/apply"
            onClick={(e) => handleNav(e, '/apply')}
            className="inline-flex min-h-[44px] items-center justify-center bg-[#A68A5B] px-6 py-3 text-sm font-medium whitespace-nowrap text-[#111214] transition-colors hover:bg-[#93774A]"
          >
            Apply for Executive Alignment →
          </a>
        </div>
      </section>

      {/* Lightbox Modal for Gallery Visuals */}
      {expanded && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={expanded.label}
          onClick={() => setExpanded(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#111214]/88 p-4 backdrop-blur-sm sm:p-8"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-5xl border border-[#2A2B2E] bg-white"
          >
            <button
              type="button"
              onClick={() => setExpanded(null)}
              aria-label="Close image preview"
              className="absolute top-3 right-3 z-10 inline-flex h-9 w-9 items-center justify-center border border-[#D9D6CE] bg-white text-[#111214] transition-colors hover:bg-[#111214] hover:text-white"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
            <div className="max-h-[78vh] overflow-auto bg-[#F6F5F1]">
              {/* SWAP WITH REAL PHOTO: Expanded gallery preview */}
              <img
                src={expanded.src}
                alt={expanded.alt}
                decoding="async"
                referrerPolicy="no-referrer"
                className="mx-auto max-h-[76vh] w-full object-contain"
              />
            </div>
            <div className="border-t border-[#D9D6CE] bg-white px-5 py-4">
              <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#7B6239]">
                {expanded.label}
              </p>
              <p className="mt-1 text-sm text-[#111214]">{expanded.caption}</p>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
