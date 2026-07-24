// Small inline-SVG icon set used across the app. Kept as one component
// so every screen references the same stroke widths and viewBoxes.
export default function Icon({ name, color = 'currentColor', size = 18 }) {
  const props = { width: size, height: size, viewBox: '0 0 24 24', fill: 'none', stroke: color, strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round' };
  switch (name) {
    case 'lens':
      return <svg {...props} strokeWidth={2.2}><circle cx="10.5" cy="10.5" r="6.5" /><path d="M15.5 15.5 21 21" /></svg>;
    case 'ask':
      return <svg {...props}><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" /></svg>;
    case 'shield':
      return <svg {...props}><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /></svg>;
    case 'cal':
      return <svg {...props}><rect x="3" y="4" width="18" height="18" rx="2" /><path d="M16 2v4M8 2v4M3 10h18" /></svg>;
    case 'doc':
      return <svg {...props}><path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z" /><path d="M14 3v6h6M9 13h6M9 17h6" /></svg>;
    case 'up':
      return <svg {...props} stroke="#A9701F"><path d="M12 16V4M6 10l6-6 6 6" /><path d="M4 20h16" /></svg>;
    case 'arrow':
      return <svg {...props} strokeWidth={2.4}><path d="M5 12h14M13 6l6 6-6 6" /></svg>;
    case 'send':
      return <svg {...props} stroke="#231400" strokeWidth={2.2}><path d="M22 2 11 13M22 2l-7 20-4-9-9-4z" /></svg>;
    case 'copy':
      return <svg {...props}><rect x="9" y="9" width="13" height="13" rx="2" /><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" /></svg>;
    case 'dl':
      return <svg {...props}><path d="M12 3v12M7 10l5 5 5-5" /><path d="M5 21h14" /></svg>;
    case 'check':
      return <svg {...props} stroke="#22795A" strokeWidth={2.4}><path d="M20 6 9 17l-5-5" /></svg>;
    case 'clock':
      return <svg {...props} stroke="#A9701F"><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></svg>;
    case 'money':
      return <svg {...props} stroke="#A9701F"><path d="M12 1v22M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" /></svg>;
    default:
      return null;
  }
}
