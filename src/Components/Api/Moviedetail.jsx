import axios from "axios";
import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

const API_KEY = "cd757b65";

export const Moviedetail = () => {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);
  const [hover, setHover] = useState(false);

  useEffect(() => {
    const fetchMovie = async () => {
      const res = await axios.get(
        `https://www.omdbapi.com/?apikey=${API_KEY}&i=${id}`
      );
      setMovie(res.data);
    };

    fetchMovie();
  }, [id]);

  if (!movie)
    return (
      <div style={styles.loadingContainer}>
        <h2 style={styles.loadingText}>🎬 Loading Movie...</h2>
      </div>
    );

  return (
    <div style={styles.container}>
      <div
        style={{
          ...styles.card,
          transform: hover ? "translateY(-10px)" : "translateY(0)",
          boxShadow: hover
            ? "0 30px 70px rgba(0,0,0,0.4)"
            : "0 20px 50px rgba(0,0,0,0.25)",
        }}
        onMouseEnter={() => setHover(true)}
        onMouseLeave={() => setHover(false)}
      >
        <img
          src={movie.Poster}
          alt={movie.Title}
          style={styles.poster}
        />

        <div style={styles.details}>
          <h1 style={styles.title}>{movie.Title}</h1>
          <p style={styles.tagline}>
            ⭐ {movie.imdbRating} | {movie.Year}
          </p>

          <div style={styles.infoBox}>
            <p><b>Genre:</b> {movie.Genre}</p>
            <p><b>Director:</b> {movie.Director}</p>
            <p><b>Actors:</b> {movie.Actors}</p>
          </div>

          <p style={styles.plot}>{movie.Plot}</p>
        </div>
      </div>
    </div>
  );
};

const styles = {
  container: {
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background:
      "linear-gradient(135deg, #ffffff, #1c1818)",
    padding: "40px 20px",
    fontFamily: "'Poppins', sans-serif",
  },

  loadingContainer: {
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "#141E30",
  },

  loadingText: {
    color: "#fff",
    fontSize: "24px",
  },

  card: {
    display: "flex",
    flexWrap: "wrap",
    backgroundColor: "rgba(255,255,255,0.1)",
    backdropFilter: "blur(12px)",
    borderRadius: "25px",
    overflow: "hidden",
    maxWidth: "900px",
    width: "100%",
    transition: "all 0.4s ease",
    color: "#fff",
  },

  poster: {
    width: "300px",
    objectFit: "cover",
  },

  details: {
    flex: 1,
    padding: "30px",
  },

  title: {
    fontSize: "32px",
    fontWeight: "700",
    marginBottom: "10px",
  },

  tagline: {
    fontSize: "16px",
    marginBottom: "15px",
    color: "#ffd700",
  },

  infoBox: {
    backgroundColor: "rgba(255,255,255,0.15)",
    padding: "15px",
    borderRadius: "15px",
    marginBottom: "20px",
    lineHeight: "1.6",
  },

  plot: {
    fontSize: "15px",
    lineHeight: "1.8",
    color: "#f1f1f1",
  },
};

export default Moviedetail;