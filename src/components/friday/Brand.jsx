export default function Brand({ compact = false }) {
  const size = compact ? 32 : 40;

  return (
    <>
      <span className="fridaygate-mark" aria-hidden="true">
        <img className="fridaygate-mark-dark" src="/fridaygate-icon.svg" width={size} height={size} alt="" />
        <img className="fridaygate-mark-light" src="/fridaygate-icon-light.svg" width={size} height={size} alt="" />
      </span>
      <span className={`font-display font-medium tracking-tight text-white ${compact ? "text-lg" : "text-2xl"}`}>
        Friday<span className="fridaygate-wordmark-accent">Gate</span>
      </span>
    </>
  );
}
