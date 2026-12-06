import React from 'react';

export default function YouTube({id, title}) {
  return (
    <div style={{position: 'relative', paddingBottom: '56.25%', height: 0, overflow: 'hidden', borderRadius: '8px', marginBottom: '1.5rem'}}>
      <iframe
        src={`https://www.youtube-nocookie.com/embed/${id}`}
        title={title}
        style={{position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', border: 0}}
        allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        referrerPolicy="strict-origin-when-cross-origin"
        allowFullScreen
      />
    </div>
  );
}
