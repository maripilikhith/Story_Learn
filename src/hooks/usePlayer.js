import { useState, useEffect, useRef, useCallback } from 'react';

/**
 * usePlayer — All video state management.
 * currentTime is stored in a ref during playback,
 * displayTime updates every 500ms to prevent render storms.
 */
export function usePlayer(videoRef) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState(1.25);
  const [volume, setVolume] = useState(1);
  const [isMuted, setIsMuted] = useState(false);
  const [duration, setDuration] = useState(0);
  const [displayTime, setDisplayTime] = useState(0);
  const [buffered, setBuffered] = useState(0);
  const [isBuffering, setIsBuffering] = useState(false);
  const [showSkipIntro, setShowSkipIntro] = useState(true);
  const currentTimeRef = useRef(0);

  // Sync display time every 500ms (not every animation frame)
  useEffect(() => {
    if (!isPlaying) return;
    const interval = setInterval(() => {
      setDisplayTime(currentTimeRef.current);
    }, 500);
    return () => clearInterval(interval);
  }, [isPlaying]);

  // Wire up video element event listeners
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const onLoadedMetadata = () => setDuration(video.duration || 0);
    const onTimeUpdate = () => {
      currentTimeRef.current = video.currentTime;
      // Hide skip intro after first 90s
      if (video.currentTime > 90) setShowSkipIntro(false);
      // Update buffered range
      if (video.buffered.length > 0) {
        setBuffered(video.buffered.end(video.buffered.length - 1));
      }
    };
    const onPlay = () => setIsPlaying(true);
    const onPause = () => setIsPlaying(false);
    const onWaiting = () => setIsBuffering(true);
    const onCanPlay = () => setIsBuffering(false);
    const onEnded = () => { setIsPlaying(false); setDisplayTime(0); };

    video.addEventListener('loadedmetadata', onLoadedMetadata);
    video.addEventListener('timeupdate', onTimeUpdate);
    video.addEventListener('play', onPlay);
    video.addEventListener('pause', onPause);
    video.addEventListener('waiting', onWaiting);
    video.addEventListener('canplay', onCanPlay);
    video.addEventListener('ended', onEnded);

    // Apply initial speed
    video.playbackRate = speed;

    return () => {
      video.removeEventListener('loadedmetadata', onLoadedMetadata);
      video.removeEventListener('timeupdate', onTimeUpdate);
      video.removeEventListener('play', onPlay);
      video.removeEventListener('pause', onPause);
      video.removeEventListener('waiting', onWaiting);
      video.removeEventListener('canplay', onCanPlay);
      video.removeEventListener('ended', onEnded);
    };
  }, [videoRef]);

  const play = useCallback(() => {
    videoRef.current?.play().catch(() => {/* Autoplay blocked — OK */});
  }, [videoRef]);

  const pause = useCallback(() => {
    videoRef.current?.pause();
  }, [videoRef]);

  const togglePlay = useCallback(() => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      video.play().catch(() => {/* Autoplay blocked — OK */});
    } else {
      video.pause();
    }
  }, [videoRef]);

  const seek = useCallback((time) => {
    const video = videoRef.current;
    if (!video) return;
    const clamped = Math.max(0, Math.min(time, video.duration || 0));
    video.currentTime = clamped;
    currentTimeRef.current = clamped;
    setDisplayTime(clamped);
  }, [videoRef]);

  const skipBy = useCallback((seconds) => {
    const video = videoRef.current;
    if (!video) return;
    seek(video.currentTime + seconds);
  }, [videoRef, seek]);

  const setPlaybackSpeed = useCallback((s) => {
    setSpeed(s);
    if (videoRef.current) videoRef.current.playbackRate = s;
  }, [videoRef]);

  const setVolumeLevel = useCallback((v) => {
    setVolume(v);
    if (videoRef.current) videoRef.current.volume = v;
    if (v > 0) setIsMuted(false);
  }, [videoRef]);

  const toggleMute = useCallback(() => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = !video.muted;
    setIsMuted(video.muted);
  }, [videoRef]);

  const skipIntro = useCallback(() => {
    seek(90);
    setShowSkipIntro(false);
  }, [seek]);

  return {
    isPlaying, speed, volume, isMuted, duration,
    displayTime, buffered, isBuffering, showSkipIntro,
    play, pause, togglePlay, seek, skipBy,
    setPlaybackSpeed, setVolumeLevel, toggleMute, skipIntro,
  };
}
