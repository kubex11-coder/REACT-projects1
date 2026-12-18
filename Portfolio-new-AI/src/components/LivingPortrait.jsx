import { useRef } from "react";
import { useInView } from "motion/react";
import base from "@/assets/living/main-base.webp";
import head from "@/assets/living/main-head.webp";
import drone from "@/assets/living/main-drone.webp";
import handL from "@/assets/living/main-handL.webp";
import handR from "@/assets/living/main-handR.webp";

// Mikroanimace ilustrace (převzato z Portfolio-JD): základ zůstává celý a nad ním
// leží vyříznuté vrstvy, které se jen nepatrně hýbou. Všechno je v % původního
// obrázku 1536×1024, takže se vše škáluje spolu a za pohybem nevznikají mezery.
const W = 1536;
const H = 1024;
const px = (x) => `${((x / W) * 100).toFixed(2)}%`;
const py = (y) => `${((y / H) * 100).toFixed(2)}%`;
const poly = (pts) => `polygon(${pts.map(([x, y]) => `${px(x)} ${py(y)}`).join(",")})`;
const box = (x, y, w, h) => ({ left: px(x), top: py(y), width: px(w), height: py(h) });

const PARTS = [
  { name: "head", src: head, left: 36.4583, top: 0, width: 27.6693, height: 38.0859, ox: 51.7647, oy: 112.8205 },
  { name: "drone", src: drone, left: 7.6823, top: 5.0781, width: 27.7344, height: 19.5313, ox: 49.7664, oy: 48.984 },
  { name: "handL", src: handL, left: 33.3984, top: 62.9883, width: 13.151, height: 10.9375, ox: 7.3465, oy: 50.6071 },
  { name: "handR", src: handR, left: 51.1719, top: 64.7461, width: 10.8073, height: 9.375, ox: 93.9759, oy: 39.1667 },
];

function Fx() {
  return (
    <>
      {/* displeje: světelný pruh pomalu přejíždí shora dolů */}
      <div className="fx fx-screen" style={{ clipPath: poly([[72, 296], [432, 332], [436, 572], [335, 578], [302, 500], [300, 468], [72, 456]]) }} />
      <div className="fx fx-screen fx-screen-b" style={{ clipPath: poly([[1108, 338], [1482, 290], [1484, 460], [1330, 478], [1275, 540], [1265, 575], [1130, 590]]) }} />
      {/* svítící panel: teplé pulzování a záře kolem */}
      <div className="fx fx-halo" style={box(1040, 0, 420, 330)} />
      <div className="fx fx-lamp" style={{ clipPath: poly([[1146, 130], [1295, 108], [1318, 196], [1166, 224]]) }} />
      {/* RGB klávesnice: barevná vlna */}
      <div className="fx fx-key" style={{ clipPath: poly([[452, 762], [938, 744], [945, 795], [452, 797]]) }} />
      {/* logo na mikině */}
      <div className="fx fx-logo" style={box(855, 480, 90, 60)} />
      {/* pára z hrnku */}
      <div className="fx fx-steam" style={box(335, 640, 44, 64)} />
      <div className="fx fx-steam fx-steam-b" style={box(370, 650, 38, 58)} />
    </>
  );
}

export default function LivingPortrait({ alt, className = "" }) {
  const ref = useRef(null);
  // mimo obrazovku se nic nehýbe
  const visible = useInView(ref, { margin: "100px" });

  return (
    <div ref={ref} data-paused={!visible} className={`living relative aspect-[3/2] w-full ${className}`}>
      <img src={base} alt={alt} width={W} height={H} fetchPriority="high" className="absolute inset-0 size-full" />
      {PARTS.map((p) => (
        <div
          key={p.name}
          className={`lp lp-${p.name}`}
          style={{ left: `${p.left}%`, top: `${p.top}%`, width: `${p.width}%`, height: `${p.height}%`, transformOrigin: `${p.ox}% ${p.oy}%` }}
        >
          <img src={p.src} alt="" aria-hidden="true" className="block size-full" />
        </div>
      ))}
      <Fx />
    </div>
  );
}
