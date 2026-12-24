export function HeroArtwork() {
  return (
    <div
      aria-hidden="true"
      className="relative h-[440px] min-w-0 flex-[1_1_420px]"
    >
      {/* Top Moromor red bar with 6 marigold woven dashes */}
      <div
        className="box-border flex items-center gap-[14px] rounded-[14px] px-7"
        style={{
          position: "absolute",
          left: "6%",
          right: 0,
          top: "40px",
          height: "84px",
          background: "#B3262F",
        }}
      >
        {Array.from({ length: 6 }).map((_, index) => (
          <span
            key={index}
            className="h-2 w-[22px] rounded-[4px]"
            style={{ background: "#F2A81D" }}
          />
        ))}
      </div>

      {/* Marigold bar */}
      <div
        className="rounded-[14px]"
        style={{
          position: "absolute",
          left: "18%",
          right: 0,
          top: "140px",
          height: "64px",
          background: "#F2A81D",
        }}
      />

      {/* Deep ink bar */}
      <div
        className="rounded-[14px]"
        style={{
          position: "absolute",
          left: 0,
          right: "8%",
          top: "220px",
          height: "64px",
          background: "#2A1A17",
        }}
      />

      {/* River teal bar with 4 marigold woven dashes */}
      <div
        className="box-border flex items-center gap-[14px] rounded-[14px] px-7"
        style={{
          position: "absolute",
          left: "12%",
          right: 0,
          top: "300px",
          height: "64px",
          background: "#1D6B66",
        }}
      >
        {Array.from({ length: 4 }).map((_, index) => (
          <span
            key={index}
            className="h-2 w-[22px] rounded-[4px]"
            style={{ background: "#F2A81D" }}
          />
        ))}
      </div>

      {/* Floating MOROMOR heart-O badge */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/moromor-mark.svg"
        alt=""
        width={132}
        height={136}
        style={{
          position: "absolute",
          right: "6%",
          top: "168px",
          width: "132px",
          height: "136px",
          filter: "drop-shadow(0 6px 0 rgba(42, 26, 23, 0.12))",
        }}
      />
    </div>
  );
}
