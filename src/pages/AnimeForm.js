import { useState } from "react";
import { db } from "../firebase";
import { collection, addDoc } from "firebase/firestore";
import "./AnimeForm.css";

export default function AnimeForm() {
  const [title, setTitle] = useState("");
  const [releaseDate, setReleaseDate] = useState("");
  const [genre, setGenre] = useState("");
  const [imageFile, setImageFile] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      let imageBase64 = "";

      if (imageFile) {
        // 1️⃣ Convert image to Base64
        const reader = new FileReader();
        reader.readAsDataURL(imageFile);

        reader.onloadend = async () => {
          imageBase64 = reader.result;

          // 2️⃣ Save anime doc in Firestore (with Base64 image)
          await addDoc(collection(db, "animes"), {
            title,
            releaseDate,
            genre,
            imageBase64,
            createdAt: new Date()
          });

          alert("Anime saved with image in Firestore ✅");

          // Reset form
          setTitle("");
          setReleaseDate("");
          setGenre("");
          setImageFile(null);
          e.target.reset();
        };
      }
    } catch (error) {
      console.error("Error adding anime: ", error);
    }
  };

  return (
    <div className="form-container">
      <form onSubmit={handleSubmit} className="form-box">
        <h2>Add Anime</h2>

        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Anime Title"
          required
        />

        <input
          type="date"
          value={releaseDate}
          onChange={(e) => setReleaseDate(e.target.value)}
          required
        />

        <input
          value={genre}
          onChange={(e) => setGenre(e.target.value)}
          placeholder="Genre"
          required
        />

        <input
          type="file"
          accept="image/*"
          onChange={(e) => setImageFile(e.target.files[0])}
          required
        />

        <button type="submit">Save</button>
      </form>
    </div>
  );
}
