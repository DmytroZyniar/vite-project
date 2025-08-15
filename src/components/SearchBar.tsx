import React from 'react';

interface Props {
  search: string;
  setSearch: (s: string) => void;
}

const SearchBar: React.FC<Props> = ({ search, setSearch }) => (
  <div className="search-bar">
    <input
      type="text"
      placeholder="Пошук за назвою, описом, тегом або пріоритетом..."
      value={search}
      onChange={e => setSearch(e.target.value)}
    />
    <div style={{
      fontSize: '0.92em',
      color: '#636262ff',
      marginTop: '4px',
      marginLeft: '2px'
    }}>
      Пошук: назва, опис, тег, пріоритет (наприклад: <b>важливо</b>, <b>робота</b>, <b>high</b>)
    </div>
  </div>
);

export default SearchBar;
