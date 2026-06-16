type SectionIconProps = {
  name: "profile" | "structure" | "journey" | "strengths" | "map" | "portfolio" | "leadership" | "teaching" | "lab" | "person" | "value" | "feedback" | "contact";
};

const icons: Record<SectionIconProps["name"], React.ReactNode> = {
  profile: (
    <>
      <circle cx="12" cy="8" r="3" />
      <path d="M5 20c1.2-4 12.8-4 14 0" />
    </>
  ),
  structure: (
    <>
      <path d="M5 7h14" />
      <path d="M5 12h10" />
      <path d="M5 17h14" />
    </>
  ),
  journey: (
    <>
      <path d="M6 18c2-8 10-4 12-12" />
      <circle cx="6" cy="18" r="2" />
      <circle cx="18" cy="6" r="2" />
    </>
  ),
  strengths: (
    <>
      <path d="M12 4l2.2 5 5.4.4-4.1 3.5 1.3 5.2L12 15.3 7.2 18l1.3-5.2-4.1-3.5 5.4-.4L12 4z" />
    </>
  ),
  map: (
    <>
      <path d="M4 7l5-2 6 2 5-2v12l-5 2-6-2-5 2V7z" />
      <path d="M9 5v12" />
      <path d="M15 7v12" />
    </>
  ),
  portfolio: (
    <>
      <path d="M7 8V6a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v2" />
      <path d="M5 8h14v11H5z" />
      <path d="M9 13h6" />
    </>
  ),
  leadership: (
    <>
      <path d="M12 4v16" />
      <path d="M6 9l6-5 6 5" />
      <path d="M7 16h10" />
    </>
  ),
  teaching: (
    <>
      <path d="M4 6h7a3 3 0 0 1 3 3v11a3 3 0 0 0-3-3H4z" />
      <path d="M20 6h-6a3 3 0 0 0-3 3" />
    </>
  ),
  lab: (
    <>
      <path d="M10 4v5l-5 8a2 2 0 0 0 1.7 3h10.6A2 2 0 0 0 19 17l-5-8V4" />
      <path d="M8 4h8" />
      <path d="M8 15h8" />
    </>
  ),
  person: (
    <>
      <path d="M12 4a4 4 0 0 1 4 4c0 3-4 5-4 5s-4-2-4-5a4 4 0 0 1 4-4z" />
      <path d="M6 20c1.4-3 10.6-3 12 0" />
    </>
  ),
  value: (
    <>
      <path d="M5 12l4 4L19 6" />
      <path d="M5 20h14" />
    </>
  ),
  feedback: (
    <>
      <path d="M5 6h14v9H9l-4 4z" />
      <path d="M8 10h8" />
    </>
  ),
  contact: (
    <>
      <path d="M4 6h16v12H4z" />
      <path d="M4 7l8 6 8-6" />
    </>
  )
};

export function SectionIcon({ name }: SectionIconProps) {
  return (
    <span className="inline-flex h-14 w-14 items-center justify-center rounded-lg border border-executiveBlue/15 bg-executiveBlue/5 text-executiveBlue/75">
      <svg aria-hidden="true" viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        {icons[name]}
      </svg>
    </span>
  );
}
