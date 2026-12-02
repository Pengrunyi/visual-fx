export interface TreeTheme {
  id: string;
  label: string;
  /** Needle color the gold foliage leans toward. */
  needle: [number, number, number];
  needleMix: number;
  /** Garland and burst lights lean toward this color. */
  spark: [number, number, number];
  sparkMix: number;
  star: string;
  glow: string;
  word: string;
  chip: string;
  ink: string;
  /** Multiplies the ground glow. White keeps the original gold pool. */
  ground: string;
}

export const TREE_THEMES: readonly TreeTheme[] = [
  {
    id: 'gold',
    label: '暖金',
    needle: [1, 0.84, 0.42],
    needleMix: 0,
    spark: [1, 0.78, 0.4],
    sparkMix: 0,
    star: '#ffd27a',
    glow: '#ffb15a',
    word: '#f8e7c0',
    chip: '#f0c36a',
    ink: '#2a1c0c',
    ground: '#ffffff',
  },
  {
    id: 'rose',
    label: '绯红',
    needle: [1, 0.34, 0.4],
    needleMix: 0.78,
    spark: [1, 0.48, 0.58],
    sparkMix: 0.5,
    star: '#ffc0cc',
    glow: '#ff6d8a',
    word: '#ffd7e0',
    chip: '#ff8aa3',
    ink: '#3a1520',
    ground: '#ffd0d8',
  },
  {
    id: 'pine',
    label: '松绿',
    needle: [0.28, 0.92, 0.48],
    needleMix: 0.74,
    spark: [0.62, 1, 0.55],
    sparkMix: 0.42,
    star: '#e4ffc4',
    glow: '#7dffb0',
    word: '#e7f6d8',
    chip: '#9be07a',
    ink: '#142414',
    ground: '#d7f5c8',
  },
  {
    id: 'copper',
    label: '琥珀',
    needle: [1, 0.52, 0.18],
    needleMix: 0.62,
    spark: [1, 0.62, 0.28],
    sparkMix: 0.38,
    star: '#ffc48a',
    glow: '#ff8a3c',
    word: '#ffe0c2',
    chip: '#f0a05a',
    ink: '#2c160c',
    ground: '#ffe0c2',
  },
];

export function themeById(id: string | undefined): TreeTheme {
  return TREE_THEMES.find((theme) => theme.id === id) ?? TREE_THEMES[0]!;
}
