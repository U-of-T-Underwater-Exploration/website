import React from 'react';

const DepthGauge = ({ depth, size = 120 }) => {
  const gaugeColor = "#42A5F5";
  const backgroundColor = "#1e1e1e";
  const digitalColor = "#42A5F5";

  const ticks = [];
  for (let i = 0; i <= 1000; i += 250) {
    const tickAngle = (i / 1000) * 180 - 90;
    const x1 = size / 2 + (size * 0.375) * Math.cos((tickAngle * Math.PI) / 180);
    const y1 = size / 2 + (size * 0.375) * Math.sin((tickAngle * Math.PI) / 180);
    const x2 = size / 2 + (size * 0.4167) * Math.cos((tickAngle * Math.PI) / 180);
    const y2 = size / 2 + (size * 0.4167) * Math.sin((tickAngle * Math.PI) / 180);

    ticks.push(
      <line
        key={`tick-${i}`}
        x1={x1}
        y1={y1}
        x2={x2}
        y2={y2}
        stroke={gaugeColor}
        strokeWidth="2"
      />
    );
  }

  return (
    <svg
      width={size}
      height={size}
      viewBox={`0 0 ${size} ${size}`}
      style={{ background: backgroundColor, borderRadius: '50%' }}
    >
      {/* Gauge Circle */}
      <circle
        cx={size / 2}
        cy={size / 2}
        r={size * 0.4167}
        stroke={gaugeColor}
        strokeWidth={size * 0.0333}
        fill="none"
      />
      
      {/* Ticks */}
      <g>
        {ticks}
      </g>
      
      {/* Digital Display (Centered) */}
      <text
        x={size / 2}
        y={size * 0.55}
        textAnchor="middle"
        fontSize={size * 0.2}
        fill={digitalColor}
        fontFamily="'Share Tech Mono', monospace"
        dominantBaseline="middle"
      >
        {depth} m
      </text>
    </svg>
  );
};

export default DepthGauge;