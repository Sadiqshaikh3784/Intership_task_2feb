import axios from "axios";
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const API_KEY = "cd757b65";

export const Movielist = () => {
    const [movies, setMovies] = useState([]);
    const [search, setSearch] = useState("iron"); // 🔥 new state
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const fetchMovies = async (movieName) => {
        try {
            setLoading(true);

            const res = await axios.get(
                `https://www.omdbapi.com/?apikey=${API_KEY}&s=${movieName}`
            );

            if (res.data.Response === "False") {
                setError("No movies found!");
                setMovies([]);
            } else {
                setMovies(res.data.Search || []);
                setError("");
            }
        } catch (err) {
            console.error(err);
            setError("Something went wrong!");
            setMovies([]);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchMovies(search); // page load pe default search
    }, []);

    const handleSearch = () => {
        if (search.trim() !== "") {
            fetchMovies(search);
        }
    };

    if (loading) return <h2 style={{ textAlign: "center" }}>Loading...</h2>;
    if (error) return <h2 style={{ textAlign: "center" }}>{error}</h2>;

    return (
        <>
            {/* 🔍 Search Input */}
            <div style={styles.searchBox}>
                <input
                    type="text"
                    placeholder="Enter movie name..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    style={styles.input}
                />
                <button onClick={handleSearch} style={styles.button}>
                    Search
                </button>
            </div>

            {/* 🎬 Movie List */}
            <div style={styles.container}>
                {movies.map((movie) => (
                    <div key={movie.imdbID} style={styles.card}>
                        <img
                            src={
                                movie.Poster !== "N/A"
                                    ? movie.Poster
                                    : "https://via.placeholder.com/300x400"
                            }
                            alt={movie.Title}
                            style={styles.image}
                        />

                        <h3>{movie.Title}</h3>
                        <p>{movie.Year}</p>

                        <Link to={`/movie/${movie.imdbID}`}>
                            <button style={styles.button}>View Details</button>
                        </Link>
                    </div>
                ))}
            </div>
        </>
    );
};

const styles = {

    searchBox: {
        display: "flex",
        justifyContent: "center",
        gap: "10px",
        margin: "20px",

    },
    input: {
        padding: "8px",
        width: "250px",
        borderRadius: "5px",
        border: "1px solid #ccc",
    },
    container: {
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
        gap: "20px",
        padding: "20px",

    },
    card: {
        border: "1px solid #ddd",
        padding: "10px",
        textAlign: "center",
        borderRadius: "10px",
        boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
        backgroundColor: "#fff",
    },
    image: {
        width: "100%",
        height: "300px",
        objectFit: "cover",
        borderRadius: "8px",
    },
    button: {
        padding: "8px 14px",
        marginTop: "10px",
        cursor: "pointer",
        borderRadius: "5px",
        border: "none",
        backgroundColor: "#007bff",
        color: "#fff",
    },
};

export default Movielist;