export default function Logo({ size = 36, text = true }) {
  return (
    <span className="inline-flex items-center gap-2.5">
      <img src="/logo.svg" width={size} height={size} alt="" />
      {text && <span className="font-display text-xl font-semibold tracking-tight text-white">Fynix</span>}
    </span>
  );
}
