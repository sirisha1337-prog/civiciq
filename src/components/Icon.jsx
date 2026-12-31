const PATHS = {
  home: 'M3 11.5 12 4l9 7.5M5.5 10v10h13V10M10 20v-6h4v6',
  camera: 'M4 8h3l2-3h6l2 3h3v11H4zM12 16.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7z',
  spark: 'M12 3l2 6.5 6.5 2.5-6.5 2.5L12 21l-2-6.5L3.5 12 10 9.5zM19 3v4M17 5h4',
  board: 'M4 4h16v16H4zM9.5 4v16M14.5 4v16M6 8h1.5M11 8h2M16 8h2M11 12h2',
  chart: 'M4 20V4M4 20h16M7 16l4-5 3 3 5-7',
  leaf: 'M5 19C4 9 10 4 20 4c0 10-6 16-15 15zM5 19c3-5 6-7 10-9',
}

export default function Icon({ name, size = 24 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={PATHS[name]} />
    </svg>
  )
}
