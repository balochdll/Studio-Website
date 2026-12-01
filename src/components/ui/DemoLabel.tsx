export function DemoLabel({ className = "" }: { className?: string }) {
  return (
    <p
      className={`small inline-flex items-center gap-2 rounded-full px-3 py-1 font-semibold ${className}`}
      style={{ boxShadow: "inset 0 0 0 1.5px currentColor" }}
    >
      Studio demonstration
    </p>
  );
}
