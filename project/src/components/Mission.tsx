export default function Mission() {
  return (
    <section className="relative py-16 overflow-hidden bg-radial-dark">
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-1/4 right-1/4 w-[400px] h-[400px] bg-amber-500/10 blur-[120px] rounded-full animate-pulse" style={{ animationDuration: '8s' }} />
        <div className="absolute bottom-1/4 left-1/4 w-[300px] h-[300px] bg-blue-500/10 blur-[100px] rounded-full animate-pulse" style={{ animationDuration: '10s', animationDelay: '2s' }} />
      </div>

      <div className="absolute inset-0 opacity-[0.02]">
        <div className="absolute top-10 left-1/4 w-32 h-32 border border-neutral-700 rounded-full animate-[spin_20s_linear_infinite]" />
        <div className="absolute bottom-20 right-1/3 w-24 h-24 border border-neutral-700 rotate-45 animate-[spin_15s_linear_infinite_reverse]" />
      </div>

    </section>
  );
}
