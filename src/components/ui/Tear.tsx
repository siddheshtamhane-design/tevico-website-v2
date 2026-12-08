/*
 * A section seam: a long hairline that tapers and fades at both ends, like a subtle tear in the page,
 * with light falling downward out of it like a lamp — Tevico teal with a tinge of Comprinno blue.
 * Place it inside a `relative` section; it sits on the section's top edge.
 */
export function Tear() {
  return (
    <>
      {/* lamp: light falls only downward, widening and fading; cut off at the tear so nothing leaks up */}
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-[26rem] overflow-hidden">
        <div className="tv-glow absolute left-1/2 -top-6 h-96 w-[92%] -translate-x-1/2 blur-2xl">
          <div className="h-full w-full bg-[radial-gradient(ellipse_45%_100%_at_50%_0%,rgb(76_203_191/0.22),rgb(0_136_248/0.09)_40%,rgb(76_203_191/0.04)_65%,transparent_85%)] [clip-path:polygon(28%_0,72%_0,100%_100%,0_100%)]" />
        </div>
      </div>
      {/* the tear itself */}
      <div aria-hidden className="absolute inset-x-0 top-0 flex flex-col items-center">
        <span className="absolute top-0 h-[2px] w-[55%] bg-[linear-gradient(90deg,transparent,rgb(76_203_191/0.55)_35%,rgb(0_136_248/0.45)_50%,rgb(76_203_191/0.55)_65%,transparent)] blur-[2px]" />
        <span className="h-[3px] w-[90%] bg-[linear-gradient(90deg,transparent,rgb(2_76_102/0.22)_50%,transparent)] [clip-path:polygon(0_50%,50%_0,100%_50%,50%_100%)]" />
        <span className="-mt-px h-[2px] w-[78%] bg-[linear-gradient(90deg,transparent,rgb(255_255_255/0.9)_50%,transparent)] [clip-path:polygon(0_50%,50%_0,100%_50%,50%_100%)]" />
      </div>
    </>
  );
}
