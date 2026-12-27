// Use the same HTML cards as the image slider.
const destinationCards = Array.from(document.querySelectorAll('#destinations article'));

function DestinationSearch({ cards }) {
  const [query, setQuery] = React.useState('');
  const [region, setRegion] = React.useState('');
  const [limit, setLimit] = React.useState(6);
  const continents = [...new Set(cards.map(card => card.dataset.continent))].sort();
  const matches = cards.filter(card => {
    const { city, country, continent } = card.dataset;
    const name = (city + ' ' + country).toLowerCase();
    return (!region || region === continent) && name.includes(query.trim().toLowerCase());
  });
  const visible = matches.slice(0, limit);

  React.useLayoutEffect(() => {
    cards.forEach(card => { card.hidden = !visible.includes(card); });
  }, [cards, visible]);

  return (
    <>
      <div className="finder">
        <div><span className="eyebrow">Explore the world</span><h2>Destinations</h2></div>
        <label>Continent
          <select className="input" id="continent" value={region}
            onChange={event => { setRegion(event.target.value); setLimit(6); }}>
            <option value="">All continents</option>
            {continents.map(name => <option key={name}>{name}</option>)}
          </select>
        </label>
        <label>Search destinations
          <input type="search" className="input" placeholder="City or country" value={query}
            onChange={event => { setQuery(event.target.value); setLimit(6); }} />
        </label>
      </div>
      <p role="status">{matches.length
        ? 'Showing ' + visible.length + ' of ' + matches.length
        : 'No matches. Try another city, country or continent.'}</p>
      {limit < matches.length && ReactDOM.createPortal(
        <button id="more" className="btn btn-outline" onClick={() => setLimit(limit + 6)}>
          Load More
        </button>,
        document.getElementById('destination-more')
      )}
    </>
  );
}

ReactDOM.createRoot(document.getElementById('destination-search')).render(
  <DestinationSearch cards={destinationCards} />
);
