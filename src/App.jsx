import { useState, useEffect } from "react";

// Función para generar un color random HEX
function generateColor() {
  return (
    "#" +
    Math.floor(Math.random() * 16777215).toString(16).padStart(6, "0")
  );
}

// Función para generar una paleta completamente random
function generatePalette(count) {
  return Array.from({ length: count }, generateColor);
}

// Función para generar una paleta armónica (variando brillo del mismo color base)
function generateHarmonicPalette(count) {
  const base = generateColor();
  const shades = [];
  for (let i = 0; i < count; i++) {
    let col = shadeColor(base, i * 20 - (count * 10));
    shades.push(col);
  }
  return shades;
}

// Ajusta brillo de un color HEX
function shadeColor(color, percent) {
  let R = parseInt(color.substring(1, 3), 16);
  let G = parseInt(color.substring(3, 5), 16);
  let B = parseInt(color.substring(5, 7), 16);

  R = Math.min(255, Math.max(0, R + percent));
  G = Math.min(255, Math.max(0, G + percent));
  B = Math.min(255, Math.max(0, B + percent));

  return (
    "#" +
    (R.toString(16).padStart(2, "0") +
      G.toString(16).padStart(2, "0") +
      B.toString(16).padStart(2, "0"))
  );
}

export default function App() {
  const [palette, setPalette] = useState([]);
  const [favorites, setFavorites] = useState([]);
  const [count, setCount] = useState(4);
  const [mode, setMode] = useState("random");

  // Cargar favoritos desde localStorage
  useEffect(() => {
    const saved = localStorage.getItem("favorites");
    if (saved) setFavorites(JSON.parse(saved));
  }, []);

  // Guardar favoritos en localStorage
  useEffect(() => {
    localStorage.setItem("favorites", JSON.stringify(favorites));
  }, [favorites]);

  const refreshPalette = () => {
    if (mode === "random") {
      setPalette(generatePalette(count));
    } else {
      setPalette(generateHarmonicPalette(count));
    }
  };

  const addFavorite = () => {
    if (palette.length > 0) {
      setFavorites([...favorites, palette]);
    }
  };

  const clearFavorites = () => {
    setFavorites([]);
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>🎨 Color Palette Generator</h1>

      {/* Controles */}
      <div style={styles.controls}>
        <label style={styles.label}>
          Colors:{" "}
          <select
            value={count}
            onChange={(e) => setCount(Number(e.target.value))}
            style={styles.select}
          >
            {[3, 4, 5, 6].map((n) => (
              <option key={n} value={n}>
                {n}
              </option>
            ))}
          </select>
        </label>

        <label style={styles.label}>
          Mode:{" "}
          <select
            value={mode}
            onChange={(e) => setMode(e.target.value)}
            style={styles.select}
          >
            <option value="random">Random</option>
            <option value="harmonic">Harmonic</option>
          </select>
        </label>
      </div>

      {/* Paleta actual */}
      <div style={styles.palette}>
        {palette.map((color, index) => (
          <div key={index} style={{ ...styles.colorBox, background: color }}>
            <span style={styles.hex}>{color}</span>
          </div>
        ))}
      </div>

      {/* Botones de acción */}
      <div style={styles.buttons}>
        <button style={styles.button} onClick={refreshPalette}>
          🔄 New Palette
        </button>
        <button style={styles.button} onClick={addFavorite}>
          ⭐ Save to Favorites
        </button>
      </div>

      {/* Favoritos */}
      <h2 style={styles.subtitle}>⭐ Favorites</h2>
      {favorites.length === 0 ? (
        <p style={{ color: "#9ccfd8" }}>No favorites yet</p>
      ) : (
        <>
          <div style={styles.favGrid}>
            {favorites.map((fav, i) => (
              <div key={i} style={styles.favPalette}>
                {fav.map((color, idx) => (
                  <div
                    key={idx}
                    style={{ ...styles.favBox, background: color }}
                  ></div>
                ))}
              </div>
            ))}
          </div>
          <button style={styles.clearButton} onClick={clearFavorites}>
            🗑️ Clear Favorites
          </button>
        </>
      )}
    </div>
  );
}

const styles = {
  container: {
    fontFamily: "sans-serif",
    textAlign: "center",
    padding: "20px",
    background: "#0d1117",
    color: "#58a6ff",
    minHeight: "100vh",
  },
  title: {
    fontSize: "2rem",
    marginBottom: "1rem",
  },
  controls: {
    marginBottom: "1rem",
    display: "flex",
    justifyContent: "center",
    gap: "20px",
    flexWrap: "wrap",
  },
  label: {
    fontSize: "1rem",
    color: "#9ccfd8",
  },
  select: {
    marginLeft: "8px",
    padding: "5px",
    borderRadius: "6px",
    border: "none",
    background: "#21262d",
    color: "#58a6ff",
  },
  palette: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(100px, 1fr))",
    gap: "15px",
    margin: "20px auto",
    maxWidth: "500px",
  },
  colorBox: {
    height: "120px",
    borderRadius: "12px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontWeight: "bold",
    color: "#fff",
    textShadow: "0 0 4px rgba(0,0,0,0.6)",
  },
  hex: {
    background: "rgba(0,0,0,0.4)",
    padding: "5px 10px",
    borderRadius: "6px",
  },
  buttons: {
    marginTop: "1rem",
    display: "flex",
    justifyContent: "center",
    gap: "10px",
    flexWrap: "wrap",
  },
  button: {
    padding: "10px 20px",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    background: "#21262d",
    color: "#58a6ff",
    fontSize: "1rem",
    transition: "0.2s",
  },
  subtitle: {
    marginTop: "2rem",
    marginBottom: "1rem",
    fontSize: "1.2rem",
    color: "#9ccfd8",
  },
  favGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(120px, 1fr))",
    gap: "10px",
    margin: "10px auto",
    maxWidth: "600px",
  },
  favPalette: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(20px, 1fr))",
    borderRadius: "8px",
    overflow: "hidden",
    boxShadow: "0 0 6px rgba(0,0,0,0.5)",
  },
  favBox: {
    height: "40px",
  },
  clearButton: {
    marginTop: "10px",
    padding: "8px 16px",
    border: "none",
    borderRadius: "6px",
    background: "#ff4d4d",
    color: "#fff",
    cursor: "pointer",
  },
};
