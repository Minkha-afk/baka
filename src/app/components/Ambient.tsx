/** Fixed background layers: drifting colored light + subtle film grain. */
export default function Ambient() {
  return (
    <>
      <div className="ambient" aria-hidden="true">
        <span />
        <span />
        <span />
      </div>
      <div className="grain" aria-hidden="true" />
    </>
  );
}
