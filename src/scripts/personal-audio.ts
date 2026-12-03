/**
 * personal-audio.ts — lazy loader for the personal-space soundtrack.
 *
 * The <audio> element ships with no sources, so the page never downloads the
 * track up front. Sources are attached the first time playback is requested
 * (entering the personal space, or pressing play on the standalone page).
 *
 * Opus/Ogg is the small default; AAC/M4A is the fallback for Safari builds
 * that cannot decode Ogg.
 */
const base = import.meta.env.BASE_URL.replace(/\/?$/, '/');

const SOUNDTRACK_SOURCES = [
  { src: `${base}audio/music_for_fun.ogg`, type: 'audio/ogg; codecs=opus' },
  { src: `${base}audio/music_for_fun.m4a`, type: 'audio/mp4' },
];

export function ensureAudioSources(audio: HTMLAudioElement): void {
  if (audio.dataset.sourcesAttached === 'true') return;
  audio.dataset.sourcesAttached = 'true';
  for (const { src, type } of SOUNDTRACK_SOURCES) {
    const source = document.createElement('source');
    source.src = src;
    source.type = type;
    audio.append(source);
  }
  audio.load();
}
