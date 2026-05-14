import React from "react";

type Props = {
  value: string;
  onChange: (v: string) => void;
  onSearch: () => void;
};

export default function SearchBar({ value, onChange, onSearch }: Props) {
  return (
    <div className="searchbar">
      <input
        aria-label="Search city"
        className="search-input"
        placeholder="Enter city or zip code"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
      <button className="btn" onClick={onSearch}>
        Search
      </button>
    </div>
  );
}
