import Image from "next/image";

const tiles = [
  {
    cls: "t1",
    src: "/gallery/whaleshark.jpg",
    alt: "Whale shark gliding through the blue waters off Oslob, Cebu",
    cap: "[ Whale Shark · Oslob ]",
  },
  {
    cls: "t2",
    src: "/gallery/sardines.jpg",
    alt: "Massive sardine run — thousands of fish schooling with sunlight above",
    cap: "[ Sardine Run · Mundo Island ]",
  },
  {
    cls: "t3",
    src: "/gallery/turtle.jpg",
    alt: "Green sea turtle resting on a coral reef",
    cap: "[ Sea Turtle · Cebu Reef ]",
  },
  {
    cls: "t4",
    src: "/gallery/nudibranch.jpg",
    alt: "Nudibranch sea slug macro shot on sandy reef floor",
    cap: "[ Nudibranch · Macro ]",
  },
  {
    cls: "t5",
    src: "/gallery/clownfish.jpg",
    alt: "Clownfish peering out from anemone tentacles",
    cap: "[ Clownfish · Anemone ]",
  },
  {
    cls: "t6",
    src: "/gallery/trevally.jpg",
    alt: "School of giant trevally and needlefish in open blue water",
    cap: "[ Trevally · Open Water ]",
  },
  {
    cls: "t7",
    src: "/gallery/turtle.jpg",
    alt: "Sea turtle close up on coral reef with small fish",
    cap: "[ Coral Reef · Cebu ]",
  },
];

export default function Gallery() {
  return (
    <section id="gallery" className="gallery">
      <div className="wrap">
        <div className="section-head">
          <div>
            <span className="eyebrow">Field notes</span>
            <h2 style={{ marginTop: "18px" }}>
              From the{" "}
              <span
                className="display-italic"
                style={{ color: "var(--coral)" }}
              >
                log book.
              </span>
            </h2>
          </div>
          <p className="lede">
            Whale sharks in Oslob, the sardine run at Mundo Island, sea turtles,
            clownfish and open-water encounters — all within reach from Cebu.
          </p>
        </div>

        <div className="gallery-grid">
          {tiles.map((tile, i) => (
            <div key={i} className={`tile ${tile.cls}`}>
              <Image
                src={tile.src}
                alt={tile.alt}
                fill
                style={{ objectFit: "cover" }}
                sizes="(max-width: 920px) 50vw, 33vw"
              />
              <span className="cap">{tile.cap}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
