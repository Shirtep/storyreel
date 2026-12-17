/*
 * English: the reference language.
 * To add a language: copy this file to locales/<code>.js, change _name, _code and the last key of the
 * first line (…LOCALES).en to your code, translate the values (keep every {placeholder}), and add a
 * <script src="locales/<code>.js"> tag in the <head> of index.html. Missing keys fall back to English.
 */
(window.LOCALES||(window.LOCALES={})).en={
  _name:"English",_code:"en",

  // Start screen
  appTitle:"Storyreel · osu! storyboard player",
  language:"Language",
  donate:"Support on Ko-fi",
  openTitle:"Open an osu! beatmap",
  openSub:"Its storyboard plays right here, in your browser.",
  another:"Open another beatmap",
  dropHere:"Drop a .osz file here or",
  browse:"browse files…",
  private:"Nothing is uploaded: the file never leaves your computer.",
  reading:"Reading the beatmap…",
  decodingAudio:"Decoding the audio…",
  stats:"Sprites: {sprites} · Commands: {commands} · Images: {images}",
  videoOk:"Embedded video: {len} of {total}",
  videoBad:"This browser can't open the beatmap's video (.{ext}); the background is shown instead.",
  videoMissing:"The beatmap asks for a video that isn't in the file.",
  difficulty:"Difficulty",
  epilepsy:"Warning: contains flashing lights and fast flicker, which may affect people with photosensitive epilepsy.",
  play:"Play (Enter)",
  resume:"Resume (Enter)",
  unofficial:"Unofficial fan project, not affiliated with osu! or ppy.",
  source:"Source code",

  // Player
  loadingImages:"loading images…",
  home:"Home",
  homeTitle:"Back to the start screen (Esc)",
  playPause:"Play / pause (Space)",
  position:"Position",
  volume:"Volume",
  export:"export",
  exportTitle:"Export as video (E)",
  code:"code",
  codeTitle:"Show the active commands (C)",
  fullscreen:"Fullscreen (F)",

  // Export dialog
  exportHeading:"Export as video",
  resolution:"Resolution",
  vertical:"vertical",
  custom:"custom",
  size:"Width × height",
  width:"Width in pixels",
  height:"Height in pixels",
  fps:"Frames per second",
  format:"Format",
  h264:"H.264 (most compatible)",
  notAvailable:"not available at this size",
  quality:"Quality",
  qNormal:"normal",
  qHigh:"high",
  qMax:"maximum",
  from:"From",
  to:"To",
  withAudio:"Include audio",
  exportGo:"Export",
  close:"Close",
  estimate:"Frames: {frames} · {rate} Mb/s · up to {size}",

  // Export progress
  preparing:"Preparing…",
  progress:"{pct} %   {done}/{total}   {fps} fps   {left} left",
  finishing:"Finishing the file…",
  done:"Done in {time}: {name} ({size})",
  cancelled:"Export cancelled.",
  failed:"Export failed: {msg}",
  save:"save",
  cancel:"cancel",

  // Errors
  errZip:"This file is not a valid .osz.",
  errNoOsu:"The file contains no beatmap (.osu).",
  errNoSb:"This beatmap has no storyboard or video. Try another version of the same song.",
  errNoAudio:"The beatmap's audio file is missing.",
  errAudio:"This browser can't decode the beatmap's audio ({msg}). Try Chrome or Firefox, opening the file directly rather than in a preview.",
  errWebCodecs:"This browser can't encode video (it lacks WebCodecs). Try an up-to-date Chrome, Edge, Brave or Firefox.",
  errSecure:"Browsers only allow exporting from https, localhost or a file opened directly.",
  errSize:"Width and height must be between 64 and {max} pixels.",
  errCodec:"This browser can't encode at that size. Try a lower resolution.",
  errRange:"The range must be between {a} and {b}.",
  errVendor:"Couldn't load {src}: the \"vendor\" folder must sit next to index.html.",
  errCanvas:"The graphics card doesn't support a canvas that large.",
  errGpuReset:"The graphics card was reset: reload the page.",
  errWebGL:"This browser lacks WebGL 2, which is needed to draw the animation.",
};
