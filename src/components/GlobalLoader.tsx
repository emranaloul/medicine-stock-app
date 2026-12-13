export default function GlobalLoader({ message }: { message: string }) {
  return (
    <main
      className="grid min-h-dvh place-items-center p-6 text-foreground"
      role="status"
      aria-live="polite"
    >
      <div className="grid justify-items-center gap-5 text-center">
        <div
          className="relative grid h-[5.5rem] w-[5.5rem] place-items-center rounded-full"
          aria-hidden="true"
        >
          <span className="absolute inset-1 animate-[loader-breathe_2.4s_ease-in-out_infinite] rounded-full border border-[hsl(172_34%_50%/25%)] shadow-[0_0_1.5rem_hsl(172_52%_42%/12%)]" />
          <span className="absolute inset-3 rounded-full border border-dashed border-[hsl(172_34%_50%/30%)]" />
          <span className="absolute inset-0 animate-[loader-orbit_3.2s_linear_infinite]">
            <span className="absolute left-1/2 top-[0.1rem] h-2 w-2 -translate-x-1/2 rounded-full bg-[#22b89a] shadow-[0_0_0.75rem_hsl(168_66%_40%/55%)]" />
          </span>
          <span className="z-[1] grid h-14 w-14 animate-[loader-float_2.8s_ease-in-out_infinite] place-items-center rounded-2xl border border-[hsl(171_42%_42%/62%)] bg-[#123f35] text-[#9ee8d0] shadow-[inset_0_1px_0_hsl(163_65%_92%/14%),0_0.65rem_1.5rem_hsl(176_68%_15%/20%)]">
            <svg
              className="h-12 w-12 overflow-visible text-[#9ee8d0]"
              viewBox="0 0 64 64"
              fill="none"
            >
              <g transform="rotate(-45 30 25)">
                <g className="origin-center animate-[capsule-open-left_2.8s_cubic-bezier(0.45,0,0.55,1)_infinite]">
                  <path className="fill-[#234d43] stroke-current stroke-[1.8] stroke-linecap-round stroke-linejoin-round" d="M30 16h-9a9 9 0 0 0 0 18h9z" />
                </g>
                <g className="origin-center animate-[capsule-open-right_2.8s_cubic-bezier(0.45,0,0.55,1)_infinite]">
                  <path className="fill-[#234d43] stroke-current stroke-[1.8] stroke-linecap-round stroke-linejoin-round" d="M30 16h9a9 9 0 0 1 0 18h-9z" />
                </g>
                <path className="animate-[capsule-seam_2.8s_ease-in-out_infinite] stroke-current stroke-[1.8] stroke-linecap-round" d="M30 16v18" />
                <g>
                  <circle
                    className="origin-center animate-[powder-release-one_2.8s_ease-out_infinite] fill-[#f6dda1] opacity-0"
                    cx="30"
                    cy="25"
                    r="4.5"
                  />
                  <circle
                    className="origin-center animate-[powder-release-two_2.8s_ease-out_infinite] fill-[#f1cf92] opacity-0"
                    cx="30"
                    cy="25"
                    r="3.5"
                  />
                  <circle
                    className="origin-center animate-[powder-release-three_2.8s_ease-out_infinite] fill-[#f6dda1] opacity-0"
                    cx="30"
                    cy="25"
                    r="3"
                  />
                  <circle
                    className="origin-center animate-[powder-release-four_2.8s_ease-out_infinite] fill-[#f1cf92] opacity-0"
                    cx="30"
                    cy="25"
                    r="2.4"
                  />
                </g>
              </g>
            </svg>
          </span>
        </div>
        <div className="grid justify-items-center gap-2.5">
          <p className="m-0 text-[0.9375rem] font-semibold">{message}</p>
          <span className="flex items-center gap-1.5" aria-hidden="true">
            <span className="h-1.5 w-1.5 animate-[loader-dot_1.1s_ease-in-out_infinite] rounded-full bg-[#22b89a]" />
            <span className="h-1.5 w-1.5 animate-[loader-dot_1.1s_0.15s_ease-in-out_infinite] rounded-full bg-[#22b89a]" />
            <span className="h-1.5 w-1.5 animate-[loader-dot_1.1s_0.3s_ease-in-out_infinite] rounded-full bg-[#22b89a]" />
          </span>
        </div>
      </div>
    </main>
  );
}
