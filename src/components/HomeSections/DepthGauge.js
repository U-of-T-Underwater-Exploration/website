const DepthGauge = ({ depth, size = 120 }) => {
    // Map depth to angle from -90 to +90 degrees
    const angle = (depth / 1000) * 180 - 90;
  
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
          stroke="#00bfff"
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
          fill="#00bfff"
          fontFamily="monospace"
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
        style={{ background: "transparent" }}
      >
        <circle
          cx={size / 2}
          cy={size / 2}
          r={size * 0.4167}
          stroke="#00bfff"
          strokeWidth={size * 0.0333}
          fill="none"
        />
        <defs>
          <clipPath id="gaugeClip">
            <circle cx={size / 2} cy={size / 2} r={size * 0.4167} />
          </clipPath>
        </defs>
        <g clipPath="url(#gaugeClip)">
          {ticks}
          <g
            transform={`rotate(${angle}, ${size / 2}, ${size / 2})`}
            style={{ transition: "transform 0.2s ease" }}
          >
            <line
              x1={size / 2}
              y1={size / 2}
              x2={size / 2}
              y2={size / 8}
              stroke="red"
              strokeWidth={size * 0.0333}
            />
          </g>
          <text
            x={size / 2}
            y={size * 0.5417}
            textAnchor="middle"
            fontSize={size * 0.1167}
            fill="#00bfff"
            fontFamily="monospace"
          >
            {depth} m
          </text>
        </g>
      </svg>
    );
  };
  
  export default DepthGauge;
  