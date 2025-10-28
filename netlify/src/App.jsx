import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';

function JamalOS() {
  const [query, setQuery] = useState('');

  function handleSearch(e) {
    e.preventDefault();
    if (!query.trim()) return;
    window.open(`https://www.google.com/search?q=${encodeURIComponent(query)}`, '_blank');
    setQuery('');
  }

  return (
    <div style={{ fontFamily:'sans-serif', display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', height:'100vh' }}>
      <h1>Jamal OS</h1>
      <form onSubmit={handleSearch} style={{ display:'flex', gap:8 }}>
        <input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search Google..." style={{ padding:12, borderRadius:8, border:'1px solid #ccc', width:300 }}/>
        <button type="submit" style={{ padding:'10px 14px', borderRadius:8 }}>Search</button>
      </form>
    </div>
  );
}

const root = createRoot(document.getElementById('root'));
root.render(<JamalOS />);
