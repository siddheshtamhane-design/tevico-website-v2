/*
 * Section seam: a single hairline running edge to edge across the page, with soft light falling straight down
 * from it, in the same style as the hero light: long, heavily blurred beams, about 60% Tevico teal and 40%
 * Comprinno blue, pale, and drifting very slowly. Place it inside a `relative isolate` section; it sits on the
 * section's top edge, behind the content.
 */
export function Tear() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[24rem] overflow-hidden">
      {/* the falling light, fading out downward */}
      <div className="absolute inset-0 [mask-image:linear-gradient(180deg,#000,rgb(0_0_0/0.6)_45%,transparent)]">
        <span className="tv-fall tv-fall-a" />
        <span className="tv-fall tv-fall-b" />
        <span className="tv-fall tv-fall-c" />
        <span className="tv-fall tv-fall-d" />
        <span className="tv-fall tv-fall-e" />
      </div>
      {/* the line, end to end */}
      <span className="absolute inset-x-0 top-0 h-px bg-[linear-gradient(90deg,rgb(76_203_191/0.25),rgb(76_203_191/0.6)_22%,rgb(0_136_248/0.45)_50%,rgb(76_203_191/0.6)_78%,rgb(76_203_191/0.25))]" />
    </div>
  );
}
