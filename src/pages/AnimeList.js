import { useEffect, useState } from "react";
import { db } from "../firebase";
import { collection, getDocs } from "firebase/firestore";
import { useNavigate } from "react-router-dom"; // ✅ import navigation
import "./AnimeList.css";

export default function AnimeList() {
  const [animes, setAnimes] = useState([]);
  const navigate = useNavigate(); // ✅ hook

  useEffect(() => {
    const fetchData = async () => {
      const querySnapshot = await getDocs(collection(db, "animes"));
      setAnimes(
        querySnapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }))
      );
    };
    fetchData();
  }, []);

  return (
    <div className="list-container">
      <h1>Anime List</h1>
      {animes.length === 0 ? (
        <p>No animes saved yet.</p>
      ) : (
        <div className="anime-grid">
          {animes.map((anime) => {
            // format release year
            const year = anime.releaseDate
              ? new Date(anime.releaseDate).getFullYear()
              : "";

            return (
              <div
                className="anime-card"
                key={anime.id}
                onClick={() => navigate(`/anime/${anime.id}`)} // ✅ go to detail page
                style={{ cursor: "pointer" }}
              >
                {anime.imageBase64 && (
                  <img
                    src={anime.imageBase64}
                    alt={anime.title}
                    className="anime-image"
                  />
                )}
                <div className="anime-info">
                  <h3>
                    {anime.title} {year && `(${year})`}
                  </h3>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
