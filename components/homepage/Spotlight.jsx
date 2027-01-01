"use client";

// Soft light that follows the pointer. Writes CSS variables directly, so moving
// the mouse never re-renders React.
export default function Spotlight({
  as: Tag = "div",
  color = "rgba(37, 99, 235, 0.10)",
  size = 320,
  className = "",
  children,
  ...props
}) {
  const track = (e) => {
    const { left, top } = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--x", `${e.clientX - left}px`);
    e.currentTarget.style.setProperty("--y", `${e.clientY - top}px`);
  };

  return (
    <Tag onPointerMove={track} className={`group relative isolate ${className}`} {...props}>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 rounded-[inherit] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background: `radial-gradient(${size}px circle at var(--x, 50%) var(--y, 50%), ${color}, transparent 70%)`,
        }}
      />
      {children}
    </Tag>
  );
}
