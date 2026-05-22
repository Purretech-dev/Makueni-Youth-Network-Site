const planes = Array.from({ length: 10 }, (_, planeIndex) => {
  const plane = planeIndex + 1;
  return Array.from({ length: 10 }, (_, pointIndex) => ({
    angle: pointIndex * 36 - 90,
    value: plane * (pointIndex + 1)
  }));
});

export default function NumberGear() {
  return (
    <section className="number-gear-section" aria-labelledby="number-gear-title">
      <div className="section-inner number-gear-layout">
        <div className="number-gear-copy">
          <p className="eyebrow">Second level number gear</p>
          <h2 id="number-gear-title">Ten round planes built from the 1-10 reference points.</h2>
          <p>
            Each ring starts from its plane number and moves clockwise by adding the same number:
            plane 2 counts by twos, plane 3 counts by threes, and the outer plane counts by tens up
            to 100.
          </p>
        </div>

        <div className="number-gear" role="img" aria-label="Circular multiplication gear from 1 to 100">
          <div className="gear-center">x</div>
          {planes.map((numbers, planeIndex) => (
            <div className="gear-plane" key={planeIndex + 1}>
              {numbers.map((item, pointIndex) => (
                <span
                  className="gear-number"
                  key={`${planeIndex}-${pointIndex}`}
                  style={
                    {
                      "--angle": `${item.angle}deg`,
                      "--radius": `${44 + planeIndex * 28}px`,
                      "--plane": planeIndex + 1
                    } as React.CSSProperties
                  }
                >
                  {item.value}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
