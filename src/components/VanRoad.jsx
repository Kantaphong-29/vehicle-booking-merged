import React from 'react';

// ตัวรถตู้ ใช้ซ้ำได้ทุกหน้า: moving = ล้อหมุนและตัวรถสั่นเบา ๆ
export function Van({ moving = false, className = '' }) {
  return (
    <svg viewBox="0 0 120 58" className={`${moving ? 'van-bounce' : ''} h-auto ${className}`} aria-hidden="true">
      <path d="M6 12q0-6 6-6h66q7 0 12 6l16 19q8 2 8 9v6q0 3-3 3H9q-3 0-3-3z" fill="#fff" stroke="#0F2E56" strokeOpacity="0.35" strokeWidth="1.2" />
      <path d="M14 13h18v15H14zM37 13h20v15H37zM62 13h16q4 0 7 4l9 11H62z" fill="#9CC3EE" />
      <path d="M6 34h99v5H6z" fill="#E0A526" />
      <rect x="107" y="40" width="7" height="5" rx="2" fill="#F0C36B" />
      {[30, 88].map((x) => (
        <g key={x} className={moving ? 'van-wheel' : ''} style={{ transformOrigin: `${x}px 49px` }}>
          <circle cx={x} cy="49" r="8.5" fill="#1B2430" />
          <circle cx={x} cy="49" r="3.5" fill="#CBD5E1" />
          <path d={`M${x} 42v14`} stroke="#CBD5E1" strokeWidth="1.2" />
        </g>
      ))}
    </svg>
  );
}

const TREES = [30, 66, 118, 160, 214, 244, 556, 596, 650, 694, 742, 780];
const STARS = [[8, 20], [17, 44], [29, 14], [38, 34], [52, 12], [61, 40], [90, 16], [95, 46]];

// ฉากรถตู้วิ่งผ่านหน้ามหาวิทยาลัย: โหมดสว่างเป็นพระอาทิตย์ขึ้น โหมดมืดเป็นกลางคืน
export default function VanRoad({ className = '' }) {
  return (
    <div className={`van-road ${className}`} aria-hidden="true">
      <div className="scene-moon" />
      <div className="scene-stars">
        {STARS.map(([x, y]) => <i key={x} style={{ left: `${x}%`, top: `${y}%` }} />)}
      </div>

      <svg className="scene-land" viewBox="0 0 800 120" preserveAspectRatio="xMidYMax slice">
        {/* พระอาทิตย์ขึ้นจากหลังเนินเขา */}
        <g className="scene-sun">
          <circle cx="556" cy="66" r="44" fill="#FFE9B8" opacity=".35" />
          <circle cx="556" cy="66" r="33" fill="#FFE2A0" opacity=".55" />
          <circle cx="556" cy="66" r="23" fill="#FFC247" />
        </g>
        <g className="scene-clouds">
          <path d="M120 52q2-9 12-8 5-10 16-6 10-2 12 7 10 0 10 7z" />
          <path d="M640 40q2-7 10-6 4-8 13-5 8-2 10 6 8 0 8 5z" />
        </g>
        {/* เนินเขา */}
        <path className="scene-hill-back" d="M0 120V88q70-30 150-12t150-6q90-28 180 2t150 4q90-26 170 6v38z" />
        <path className="scene-hill-front" d="M0 120V102q110-22 230-6t240-4q130-18 330 6v22z" />

        {/* มหาวิทยาลัย: อาคารหลักหน้าจั่วเสาเรียง ปีกอาคารสองข้าง และหอนาฬิกา */}
        <g className="uni-wall">
          <path d="M270 78h260v42H270z" />
          <path d="M346 62h108v58H346z" />
          <path d="M389 32h22v24h-22z" />
        </g>
        <g className="uni-roof">
          <path d="M264 78l8-9h74v9zM454 78v-9h74l8 9z" />
          <path d="M338 64l62-23 62 23z" />
          <path d="M385 33l15-13 15 13z" />
          <path d="M340 112h120v3H340zM334 116h132v4H334z" />
        </g>
        <path d="M400 20V8" stroke="#C9D3E2" strokeWidth="1.2" />
        <path className="uni-flag" d="M400 8h13v7h-13z" />
        <circle cx="400" cy="38" r="4.2" fill="#fff" stroke="#E0A526" strokeWidth="1.3" />
        <path d="M400 35.6V38l1.8 1.2" stroke="#0F2E56" strokeWidth=".8" fill="none" />
        <circle cx="400" cy="55" r="4" fill="#E0A526" />
        <g className="uni-shade"><path d="M352 72h96v40h-96z" /></g>
        <g className="uni-column">
          {[353, 370, 387, 407, 424, 441].map((x) => <path key={x} d={`M${x} 70h6v42h-6z`} />)}
          <path d="M346 66h108v5H346z" />
        </g>
        <g className="scene-windows">
          {[280, 296, 312, 328, 463, 479, 495, 511].map((x) => (
            <path key={x} d={`M${x} 84h9v10h-9zM${x} 101h9v10h-9z`} />
          ))}
          <path d="M395 92h10v20h-10z" />
        </g>

        {/* ต้นไม้ */}
        {TREES.map((x, i) => (
          <g key={x} className="scene-tree">
            <path d={`M${x - 1.5} 98h3v22h-3z`} />
            <ellipse cx={x} cy={95} rx={i % 3 === 0 ? 13 : 9} ry={i % 2 ? 13 : 10} />
          </g>
        ))}
      </svg>

      <div className="scene-tarmac" />
      <div className="van-drive">
        <span className="headlight" />
        <Van moving className="w-full relative" />
      </div>
      <div className="road-line" />
    </div>
  );
}
