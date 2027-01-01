// The animals that live in the box: a squirrel and a baby lamb.
// `level` is how strong the feeling is: quiet, medium or strong.

const round = { fill: "none", strokeLinecap: "round", strokeLinejoin: "round" };

/** Sitting up with an acorn. Drawn in a 220 x 200 space. */
export function SquirrelSitting() {
  return (
    <g>
      <path d="M134,176 C176,182 204,150 196,108 C192,84 176,72 180,50 C183,34 170,20 152,24 C130,29 126,54 136,76 C146,98 148,116 138,138 C132,152 128,166 134,176 Z" fill="#8f4a28" />
      <path d="M144,166 C172,164 188,140 183,110 C179,88 164,76 166,54 C167,42 160,34 151,37 C140,42 139,58 146,74 C157,98 160,120 150,144 Z" fill="#b0653a" />
      <path d="M152,158 Q172,140 170,112 M160,154 Q180,136 177,108 M168,96 Q158,76 158,56 M160,92 Q150,72 152,50 M164,130 Q168,112 160,94" stroke="#d99a66" strokeWidth="1.8" opacity="0.7" {...round} />
      <path d="M192,98 l7,-3 M197,116 l7,0 M195,134 l7,3 M187,152 l6,5 M180,44 l6,-3 M168,26 l3,-6 M152,24 l-1,-6 M174,172 l4,6" stroke="#6f3519" strokeWidth="1.8" {...round} />
      <path d="M92,84 C118,86 140,112 140,144 C140,168 128,180 104,180 C82,180 72,164 74,140 C75,118 78,96 92,84 Z" fill="#a95c34" />
      <path d="M84,102 C76,122 74,150 82,168 C90,174 98,166 97,146 C97,126 94,110 84,102 Z" fill="#f0e2cf" />
      <path d="M112,128 C134,126 144,146 138,164 C133,178 116,182 104,176 C96,166 96,132 112,128 Z" fill="#b76a3e" />
      <path d="M110,136 Q98,150 104,172" stroke="#7f4022" strokeWidth="2" {...round} />
      <path d="M124,176 C108,172 86,174 78,180 C76,186 82,188 92,188 H122 C130,186 130,179 124,176 Z" fill="#9c5430" />
      <path d="M92,52 L96,28 L106,48 Z" fill="#8f4a28" />
      <path d="M78,50 L80,26 L93,46 Z" fill="#a95c34" stroke="#8f4a28" strokeWidth="1.5" />
      <path d="M80,26 l-2,-8 M80,26 l2,-8 M96,28 l0,-8 M96,28 l4,-7" stroke="#6f3519" strokeWidth="1.8" {...round} />
      <path d="M82,46 L82,34 L88,45 Z" fill="#dba98a" />
      <path d="M104,62 C104,48 90,42 76,46 C62,50 52,62 46,70 C43,75 46,80 52,81 C60,90 76,96 90,92 C102,88 106,76 104,62 Z" fill="#a95c34" />
      <path d="M47,74 C52,84 66,92 82,92 C80,82 66,76 47,74 Z" fill="#f0e2cf" />
      <circle cx="72" cy="63" r="7.5" fill="#e3bd97" />
      <circle cx="72" cy="63" r="5.6" fill="#1c1210" />
      <circle cx="70" cy="61" r="1.8" fill="#fff" />
      <ellipse cx="46.5" cy="72" rx="3" ry="2.4" fill="#3b2018" />
      <path d="M54,76 Q40,74 30,68 M54,78 Q40,80 30,79 M56,80 Q44,86 36,90" stroke="#e8d6c2" opacity="0.8" {...round} />
      <path d="M62,112 C52,110 48,120 51,128 C54,136 61,139 65,138 C71,134 74,126 72,118 Z" fill="#c08a45" />
      <path d="M50,116 C52,105 70,104 75,116 C68,120 57,120 50,116 Z" fill="#6b4726" />
      <path d="M63,107 v-5" stroke="#6b4726" strokeWidth="2.5" {...round} />
      <path d="M96,106 C88,116 78,122 68,122" stroke="#b76a3e" strokeWidth="10" {...round} />
      <path d="M68,119 l-5,1 M68,122 l-5,2 M69,125 l-4,3" stroke="#5e2d16" strokeWidth="1.6" {...round} />
      <path d="M108,98 l5,6 M118,108 l4,7 M104,112 l3,6 M128,122 l3,7 M88,54 l6,2 M92,64 l5,2 M118,146 l5,5 M124,158 l3,6" stroke="#7f4022" strokeWidth="1.5" opacity="0.8" {...round} />
    </g>
  );
}

/** Mid-run, facing right. Drawn in a 130 x 70 space. */
export function SquirrelRunning() {
  return (
    <g>
      <path d="M48,42 C34,48 22,42 14,30 C8,20 -2,22 -4,12 C6,2 24,6 32,18 C38,28 44,30 52,28 Z" fill="#8f4a28" />
      <path d="M46,38 C34,42 26,36 20,26 C15,18 8,18 4,13 C14,8 24,14 29,22 C34,31 42,33 48,32 Z" fill="#b0653a" />
      <path d="M52,46 L34,60 M60,48 L46,64 M90,46 L108,58 M84,48 L98,64" stroke="#8f4a28" strokeWidth="7" {...round} />
      <path d="M44,40 C48,24 72,22 88,28 C100,32 102,44 92,50 C76,56 46,56 44,40 Z" fill="#a95c34" />
      <path d="M58,50 C70,55 84,54 92,48 C84,46 68,46 58,50 Z" fill="#f0e2cf" />
      <path d="M92,18 L90,6 L99,14 Z M99,17 L101,5 L107,15 Z" fill="#8f4a28" />
      <path d="M84,30 C84,18 94,13 104,16 C114,19 122,27 124,32 C124,37 118,38 113,38 C104,44 86,42 84,30 Z" fill="#a95c34" />
      <path d="M123,33 C118,39 108,41 99,40 C102,35 112,33 123,33 Z" fill="#f0e2cf" />
      <circle cx="106" cy="25" r="4.4" fill="#e3bd97" />
      <circle cx="106" cy="25" r="3.2" fill="#1c1210" />
      <circle cx="107" cy="24" r="1" fill="#fff" />
      <circle cx="124" cy="31.5" r="1.8" fill="#3b2018" />
    </g>
  );
}

const WOOL = "#f3ebdf";
const WOOL_LINE = "#d8cab6";
const HOOF = "#7a655a";

/** The baby lamb, curled up. Its eyes close when sadness is strong. Drawn in 220 x 200. */
export function Lamb({ level }) {
  const asleep = level === "strong";
  return (
    <g>
      <path d="M76,112 C88,86 124,76 152,84 C182,90 200,116 196,144 C192,168 168,176 136,176 C100,176 70,168 66,146 C64,132 70,120 76,112 Z" fill={WOOL} />
      <path d="M182,142 C194,142 198,154 190,162 C182,166 174,160 174,152 Z" fill="#e6dac8" />
      <path
        d="M118,98 q5,-5 9,0 M138,94 q5,-5 9,0 M158,102 q5,-5 9,0 M126,114 q5,-5 9,0 M146,112 q5,-5 9,0 M168,118 q5,-5 9,0 M134,132 q5,-5 9,0 M154,132 q5,-5 9,0 M172,138 q5,-5 9,0 M136,150 q5,-5 9,0 M156,152 q5,-5 9,0"
        stroke={WOOL_LINE}
        strokeWidth="2"
        {...round}
      />
      <path d="M150,172 C132,164 110,166 96,172 M52,172 H112" stroke="#eee2d2" strokeWidth="12" {...round} />
      <path d="M92,166 L82,169 Q80,177 88,179 L97,178 Z M54,166 L42,167 Q38,176 46,178 L55,178 Z" fill={HOOF} />
      <g transform="rotate(-10 78 132)">
        <path d="M108,104 C124,104 132,120 128,138 C118,140 107,128 104,116 Z M48,106 C32,106 24,120 28,136 C38,138 48,126 52,116 Z" fill="#e6d7c3" />
        <path d="M111,111 C119,113 123,122 122,131 C115,129 110,122 108,116 Z M45,112 C37,114 32,121 32,130 C40,128 45,122 48,116 Z" fill="#e5b3a8" />
        <path d="M78,84 C100,84 111,100 110,120 C109,142 96,158 78,158 C60,158 47,142 46,120 C45,100 56,84 78,84 Z" fill="#f7eee2" />
        <ellipse cx="78" cy="142" rx="18" ry="14" fill="#f0ddcf" />
        <path d="M55,98 C55,85 66,79 76,83 C88,77 103,85 102,99 C95,98 93,106 86,102 C80,109 72,107 69,102 C62,106 59,98 55,98 Z" fill={WOOL} stroke={WOOL_LINE} strokeWidth="1.5" />
        <path d="M67,91 q5,-5 9,0 M82,91 q5,-5 9,0" stroke={WOOL_LINE} strokeWidth="2" {...round} />
        {asleep ? (
          <path d="M54,121 Q61,128 68,121 M88,121 Q95,128 102,121 M57,125 l-2,3 M65,125 l1.5,3 M91,125 l-1.5,3 M99,125 l2,3" stroke="#4a3a35" strokeWidth="2.4" {...round} />
        ) : (
          <g>
            <ellipse cx="61" cy="121" rx="6.5" ry="7.5" fill="#2c211f" />
            <ellipse cx="95" cy="121" rx="6.5" ry="7.5" fill="#2c211f" />
            <circle cx="63" cy="118" r="2.4" fill="#fff" />
            <circle cx="97" cy="118" r="2.4" fill="#fff" />
          </g>
        )}
        <ellipse cx="54" cy="134" rx="6" ry="3.5" fill="#e8a79c" opacity="0.45" />
        <ellipse cx="102" cy="134" rx="6" ry="3.5" fill="#e8a79c" opacity="0.45" />
        <path d="M71,137 Q78,133 85,137 L79.5,143.5 H76.5 Z" fill="#d9978c" />
        <path d="M78,143 V146 M78,146 Q74,149.5 71,147 M78,146 Q82,149.5 85,147" stroke="#9a746b" strokeWidth="1.8" {...round} />
      </g>
    </g>
  );
}

/** An animal on its own, for use outside the box (e.g. the intensity check). */
export default function Animal({ species, level = "quiet" }) {
  if (species === "lamb") {
    return (
      <svg viewBox="20 74 184 110" aria-hidden="true" className="h-16">
        <Lamb level={level} />
      </svg>
    );
  }
  if (level === "quiet") {
    return (
      <svg viewBox="26 14 182 178" aria-hidden="true" className="h-16">
        <SquirrelSitting />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 260 74" aria-hidden="true" className={`h-16 overflow-visible ${level === "strong" ? "squirrel-zoom" : "squirrel-trot"}`}>
      <g transform="translate(4 4)">
        <SquirrelRunning />
      </g>
      <g transform="translate(134 4)">
        <SquirrelRunning />
      </g>
    </svg>
  );
}
