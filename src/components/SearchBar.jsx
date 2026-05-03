import { useState } from 'react';

export default function SearchBar({ onSearch, loading }) {
  const [input, setInput] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (input.trim()) onSearch(input.trim());
  };

  return (
    <form className="search-form" onSubmit={handleSubmit}>
      <div className="search-box">
        <span className="search-prefix">github.com/</span>
        <input
          className="search-input"
          type="text"
          placeholder="username"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          disabled={loading}
          spellCheck={false}
          autoComplete="off"
        />
        <button className="search-btn" type="submit" disabled={loading || !input.trim()}>
          {loading ? <span className="spinner" /> : '→'}
        </button>
      </div>
    </form>
  );
}
