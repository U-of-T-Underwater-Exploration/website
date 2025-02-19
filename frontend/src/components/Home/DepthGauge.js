import React from 'react';

const DepthGauge = ({ depth, size = 120 }) => {
  const gaugeColor = "#ccdafc";
  const backgroundColor = "#1e1e1e";
  const digitalColor = "#ccdafc";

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

    const labelX =
      size / 2 + (size * 0.2917) * Math.cos((tickAngle * Math.PI) / 180);
    const labelY =
      size / 2 +
      (size * 0.2917) * Math.sin((tickAngle * Math.PI) / 180) +
      size * 0.0417;
    ticks.push(
      <text
        key={`label-${i}`}
        x={labelX}
        y={labelY}
        textAnchor="middle"
        fontSize={size * 0.0833}
        fill={gaugeColor}
        fontFamily="'Share Tech Mono', monospace"
      >
        {i}
      </text>
    );
  }

  return (
    <svg
      width={size}
      height={size}
      viewBox={`0 0 ${size} ${size}`}
      style={{ background: backgroundColor, borderRadius: '50%' }}
    >
      {/* Glow Effect Definition */}
      <defs>
        <filter id="glow">
          <feGaussianBlur stdDeviation="2" result="coloredBlur"/>
          <feMerge>
            <feMergeNode in="coloredBlur"/>
            <feMergeNode in="coloredBlur"/>
            <feMergeNode in="coloredBlur"/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>
      </defs>

      {/* Gauge Circle */}
      <circle
        cx={size / 2}
        cy={size / 2}
        r={size * 0.4167}
        stroke={gaugeColor}
        strokeWidth={size * 0.0333}
        fill="none"
      />
      
      {/* Ticks and Labels */}
      <g>
        {ticks}
      </g>
      
      {/* Digital Display with Glow */}
      <text
        x={size / 2}
        y={size * 0.65}
        textAnchor="middle"
        fontSize={size * 0.2}
        fill={digitalColor}
        fontFamily="'Share Tech Mono', monospace"
        filter="url(#glow)"
      >
        {depth} m
      </text>
    </svg>
  );
};

export default DepthGauge;
