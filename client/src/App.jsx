import { useEffect, useState } from "react";
import "./App.css";

function App() {
    const [movies, setMovies] = useState([]);
    const [search, setSearch] = useState("");
    const [selected, setSelected] = useState(null);
    const [editing, setEditing] = useState(null);

    const [form, setForm] = useState({
        nazev: "",
        reziser: "",
        zanr: "",
        obrazek: "",
        popis: "",
        hodnoceni: ""
    });

    useEffect(() => {
        fetch("http://localhost:3000/movies")
            .then(res => res.json())
            .then(data => setMovies(data));
    }, []);

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const validate = () => {
        const rating = Number(form.hodnoceni);

        if (!form.nazev || !form.reziser || !form.zanr || !form.obrazek || !form.popis || !form.hodnoceni) {
            alert("Vyplň všechno!");
            return false;
        }

        if (rating < 1 || rating > 10) {
            alert("Hodnocení musí být 1–10");
            return false;
        }

        return true;
    };

    const addMovie = () => {
        if (!validate()) return;

        fetch("http://localhost:3000/movies", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                ...form,
                rok: 2024,
                hodnoceni: Number(form.hodnoceni)
            })
        })
            .then(res => res.json())
            .then(newMovie => {
                setMovies([...movies, newMovie]);
                resetForm();
            });
    };

    const saveEdit = () => {
        if (!validate()) return;

        fetch(`http://localhost:3000/movies/${editing.id}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(form)
        }).then(() => {
            setMovies(movies.map(m => m.id === editing.id ? { ...form, id: editing.id } : m));
            setEditing(null);
            resetForm();
        });
    };

    const deleteMovie = (id) => {
        if (!window.confirm("Opravdu smazat?")) return;

        fetch(`http://localhost:3000/movies/${id}`, {
            method: "DELETE"
        }).then(() => {
            setMovies(movies.filter(m => m.id !== id));
        });
    };

    const startEdit = (movie) => {
        setEditing(movie);
        setForm(movie);
    };

    const resetForm = () => {
        setForm({
            nazev: "",
            reziser: "",
            zanr: "",
            obrazek: "",
            popis: "",
            hodnoceni: ""
        });
    };

    const filtered = movies.filter(m =>
        m.nazev.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div className="container">
            <h1>🎬 Seznam filmů</h1>

            {/* 🔍 SEARCH */}
            <input
                className="search"
                placeholder="🔍 Hledat film..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
            />

            {/* 🎬 GRID */}
            <div className="grid">
                {filtered.map(movie => (
                    <div key={movie.id} className="card">
                        <button className="delete" onClick={() => deleteMovie(movie.id)}>✖</button>

                        <img src={movie.obrazek} alt="" onClick={() => setSelected(movie)} />

                        <h3>{movie.nazev}</h3>
                        <p>{movie.rok}</p>
                        <p className="rating">⭐ {movie.hodnoceni}/10</p>

                        <button className="editBtn" onClick={() => startEdit(movie)}>
                            Upravit
                        </button>
                    </div>
                ))}
            </div>

            {/* 🎬 DETAIL MODAL */}
            {selected && (
                <div className="modal" onClick={() => setSelected(null)}>
                    <div className="modalContent wide" onClick={e => e.stopPropagation()}>
                        <img src={selected.obrazek} alt="" />

                        <div className="modalText">
                            <button className="close" onClick={() => setSelected(null)}>✖</button>

                            <h2>{selected.nazev}</h2>
                            <p><b>Režisér:</b> {selected.reziser}</p>
                            <p><b>Žánr:</b> {selected.zanr}</p>
                            <p className="rating">⭐ {selected.hodnoceni}/10</p>
                            <p>{selected.popis}</p>

                            <button onClick={() => setSelected(null)}>Zavřít</button>
                        </div>
                    </div>
                </div>
            )}

            {/* ✏️ EDIT MODAL */}
            {editing && (
                <div className="modal" onClick={() => setEditing(null)}>
                    <div className="modalContent" onClick={e => e.stopPropagation()}>
                        <h2>Upravit film</h2>

                        <input name="nazev" placeholder="Název" value={form.nazev} onChange={handleChange} />
                        <input name="reziser" placeholder="Režisér" value={form.reziser} onChange={handleChange} />
                        <input name="zanr" placeholder="Žánr" value={form.zanr} onChange={handleChange} />
                        <input name="obrazek" placeholder="Obrázek (/images/...)" value={form.obrazek} onChange={handleChange} />
                        <input name="hodnoceni" placeholder="1-10" value={form.hodnoceni} onChange={handleChange} />
                        <textarea name="popis" placeholder="Popis" value={form.popis} onChange={handleChange} />

                        <button onClick={saveEdit}>Uložit</button>
                    </div>
                </div>
            )}

            {/* ➕ ADD */}
            <div className="add">
                <h2>Přidat film</h2>

                <input name="nazev" placeholder="Název" value={form.nazev} onChange={handleChange} />
                <input name="reziser" placeholder="Režisér" value={form.reziser} onChange={handleChange} />
                <input name="zanr" placeholder="Žánr" value={form.zanr} onChange={handleChange} />
                <input name="obrazek" placeholder="Obrázek (/images/...)" value={form.obrazek} onChange={handleChange} />
                <input name="hodnoceni" placeholder="1-10" value={form.hodnoceni} onChange={handleChange} />

                <textarea name="popis" placeholder="Popis" value={form.popis} onChange={handleChange} />

                <button onClick={addMovie}>Přidat</button>
            </div>
        </div>
    );
}

export default App;