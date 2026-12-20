// Colours for what the editor draws on canvases; the same palette as styles.css,
// taken from Resolume Arena 7. Opened from STLT, the editor takes STLT's palette instead
// (useHost, with body.host-stltvj in styles.css): its Ember look, amber on warm near-black.
export const THEME = {
  stage: '#16151c',
  panel: '#0b0b10',
  grid: '#272532',
  text: '#e8e8e8',
  textDim: '#9a93a8',
  accent: '#8b5cf6',
  onAccent: '#1a0b2e',
  accentWash: 'rgba(139, 92, 246, 0.16)',
  sliceOff: '#0b0b10',
  sliceHover: '#3a2a52',
  outline: '#d946ef',
  header: '#2a1f3d',
};

const STLTVJ = {
  stage: '#0a0908',
  panel: '#171513',
  grid: '#1d1b18',
  text: '#f1ede7',
  textDim: '#8b847a',
  accent: '#ffa62b',
  onAccent: '#1d1203',
  accentWash: 'rgba(255, 166, 43, 0.14)',
  sliceOff: '#141210',
  sliceHover: '#2a2116',
  outline: '#655f57',
  header: '#2a2724',
};

// The program the effects run in, for the editor's wording: 'Resolume' or 'STLT'.
export let HOST_NAME = 'Resolume';

export function useHost(stltvj) {
  if (!stltvj) return;
  HOST_NAME = 'STLT';
  Object.assign(THEME, STLTVJ);
  document.body.classList.add('host-stltvj');
  document.title = 'Basel Jawash Chaser for STLT';
}
