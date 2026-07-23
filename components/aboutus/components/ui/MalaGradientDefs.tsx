/** Rendered once per page — supplies the #malaGrad gradient referenced by .mala-thread in globals.css. */
export default function MalaGradientDefs() {
  return (
    <svg width="0" height="0" className="absolute" aria-hidden focusable="false">
      <defs>
        <linearGradient id="malaGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#C58A17" />
          <stop offset="100%" stopColor="#EAB308" />
        </linearGradient>
      </defs>
    </svg>
  );
}
