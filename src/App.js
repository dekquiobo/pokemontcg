import React from "react";
import { Provider } from "react-redux";
import { store } from "./redux/store";
import { useGetCardsQuery } from "./redux/pokemonApi";

function AppContent() {
  const { data, error, isLoading } = useGetCardsQuery();

  if (isLoading) return <div>Loading Pokémon cards...</div>;
  if (error) return <div>Error fetching cards</div>;

  return (
    <div style={{ textAlign: "center", padding: "20px" }}>
      <h1>Pokémon Cards</h1>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))",
          gap: "20px",
          marginTop: "20px",
        }}
      >
        {data.data.map((card) => (
          <div
            key={card.id}
            style={{
              border: "1px solid #ccc",
              borderRadius: "10px",
              padding: "10px",
            }}
          >
            <img src={card.images.small} alt={card.name} />
            <p>{card.name}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function App() {
  return (
    <Provider store={store}>
      <AppContent />
    </Provider>
  );
}

export default App;