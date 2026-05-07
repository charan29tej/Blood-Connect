export default function SkeletonCards({ count = 9 }) {
  return (
    <>
      {Array.from({ length: count }).map((_, i) => (
        <div className="skeleton-card" key={i}>
          <div style={{ display: 'flex', gap: '12px', marginBottom: '12px' }}>
            <div className="skel skel-circle"></div>
            <div style={{ flex: 1 }}>
              <div className="skel" style={{ height: '14px', width: '70%' }}></div>
              <div className="skel" style={{ height: '12px', width: '45%' }}></div>
            </div>
          </div>
          <div className="skel" style={{ height: '1px', marginBottom: '12px' }}></div>
          <div className="skel" style={{ height: '12px', width: '80%' }}></div>
          <div className="skel" style={{ height: '12px', width: '60%' }}></div>
          <div style={{ display: 'flex', gap: '8px', marginTop: '14px' }}>
            <div className="skel" style={{ height: '32px', flex: 1, borderRadius: '8px' }}></div>
            <div className="skel" style={{ height: '32px', flex: 1, borderRadius: '8px' }}></div>
          </div>
        </div>
      ))}
    </>
  );
}
