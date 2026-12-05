// Line icons for the Expertise items, in the same order as `expertise` in
// lib/vector-content.ts. 24x24, 1.5px round stroke, drawn at 34px; colour comes
// from CSS via currentColor. Decorative: each item's heading names the area.
const ICONS = [
  // 1. Product Marketing & Positioning (target)
  '<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.5"/><circle cx="12" cy="12" r="1" fill="currentColor"/><path d="M12 1.5v3M12 19.5v3M1.5 12h3M19.5 12h3"/>',
  // 2. Brand, Creative & Content (pen nib)
  '<path d="M14.5 3.5l6 6-9.5 9.5-6.5 1.5 1.5-6.5z"/><path d="M5 19l5.2-5.2"/><circle cx="11.6" cy="12.4" r="1.6"/><path d="M12.5 5.5l6 6"/>',
  // 3. Customer Experience & UX (cursor on a screen)
  '<rect x="2.5" y="3.5" width="19" height="14" rx="2"/><path d="M2.5 7.5h19"/><path d="M11 9.8l6.6 2.6-2.8 1 2 2.8-1.3.9-2-2.8-2.5 1.8z"/>',
  // 4. Product-Led Growth & Lifecycle (loop with a check)
  '<path d="M20 12a8 8 0 0 1-13.7 5.6"/><path d="M4 12a8 8 0 0 1 13.7-5.6"/><path d="M18 2.8v3.8h-3.8"/><path d="M6 21.2v-3.8h3.8"/><path d="M10 12l1.6 1.6L14.5 10.5"/>',
  // 5. Omnichannel GTM (megaphone)
  '<path d="M3.5 10v4h3l7 4.5v-13l-7 4.5z"/><path d="M17 9a4.2 4.2 0 0 1 0 6"/><path d="M19.6 6.4a8 8 0 0 1 0 11.2"/><path d="M6.5 14l1.5 5.5h2.5L9.5 15.6"/>',
  // 6. Growth Analytics & MarTech (rising chart)
  '<path d="M3.5 20.5h17"/><path d="M6 20.5v-5M10.5 20.5v-8M15 20.5v-6M19.5 20.5v-11"/><path d="M4 11.5l5-5 4 3 6.5-6"/><path d="M16 3.5h3.5V7"/>',
  // 7. 0→1 Launches & Transformation (rocket)
  '<path d="M14.5 3.5c3 0 6 .2 6 .2s.2 3-.1 6c-.6 3.8-4.6 7.2-7.4 8.8l-5.5-5.5c1.6-2.8 5-6.8 7-9.5z"/><circle cx="15.2" cy="8.8" r="1.7"/><path d="M7.5 13l-3.5-.2 2.6-3.3 4.2-.2"/><path d="M11 16.5l.2 3.5 3.3-2.6.2-4.2"/><path d="M5.5 16.5c-1.5 1-2 4-2 4s3-.5 4-2"/>',
  // 8. Team Leadership & Scale (team)
  '<circle cx="12" cy="7.5" r="3.2"/><path d="M5.5 20.5c0-3.6 2.9-6.5 6.5-6.5s6.5 2.9 6.5 6.5"/><circle cx="4.8" cy="9.8" r="2.2"/><path d="M1.5 18c.2-2.4 1.6-4 3.5-4.3"/><circle cx="19.2" cy="9.8" r="2.2"/><path d="M22.5 18c-.2-2.4-1.6-4-3.5-4.3"/>',
];

export function ExpertiseIcon({ index }: { index: number }) {
  return (
    <span className="xicon">
      <svg
        viewBox="0 0 24 24"
        width="34"
        height="34"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        focusable="false"
        dangerouslySetInnerHTML={{ __html: ICONS[index] ?? "" }}
      />
    </span>
  );
}
