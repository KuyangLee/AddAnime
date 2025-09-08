import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { db } from "../firebase";
import { doc, getDoc, updateDoc } from "firebase/firestore";
import { getStorage, ref, uploadBytes, getDownloadURL } from "firebase/storage";
import "./AnimeDetail.css"; // <-- CSS file here

export default function AnimeDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [anime, setAnime] = useState(null);
  const [formData, setFormData] = useState({
    description: "",
    episodes: [],
    completed: false,
  });
  const storage = getStorage();

  useEffect(() => {
    const fetchAnime = async () => {
      const docRef = doc(db, "animes", id);
      const docSnap = await getDoc(docRef);
      if (docSnap.exists()) {
        setAnime({ id: docSnap.id, ...docSnap.data() });
        setFormData({
          description: docSnap.data().description || "",
          episodes: docSnap.data().episodes || [],
          completed: docSnap.data().completed || false,
        });
      }
    };
    fetchAnime();
  }, [id]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleEpisodeChange = (index, field, value) => {
    const newEpisodes = [...formData.episodes];
    newEpisodes[index][field] = value;
    setFormData({ ...formData, episodes: newEpisodes });
  };

  const handleVideoUpload = async (index, file) => {
    if (!file) return;
    const storageRef = ref(storage, `animes/${id}/episode-${index + 1}-${file.name}`);
    await uploadBytes(storageRef, file);
    const downloadURL = await getDownloadURL(storageRef);

    const newEpisodes = [...formData.episodes];
    newEpisodes[index].videoUrl = downloadURL;
    setFormData({ ...formData, episodes: newEpisodes });
  };

  const addEpisode = () => {
    if (formData.completed) return;
    setFormData({
      ...formData,
      episodes: [...formData.episodes, { title: "", description: "", videoUrl: "" }],
    });
  };

  const saveChanges = async () => {
    const docRef = doc(db, "animes", id);
    await updateDoc(docRef, formData);
    alert("Anime updated!");
  };

  const markComplete = async () => {
    const docRef = doc(db, "animes", id);
    await updateDoc(docRef, { ...formData, completed: true });
    setFormData({ ...formData, completed: true });
    alert("Anime marked as complete!");
  };

  if (!anime) return <p className="loading">Loading...</p>;

  return (
    <div className="detail-container">
      <button className="back-btn" onClick={() => navigate("/")}>
        ← Back to List
      </button>

      <h1 className="anime-title">{anime.title}</h1>
      {anime.imageBase64 && (
        <img src={anime.imageBase64} alt={anime.title} className="anime-cover" />
      )}

      <div className="section">
        <label className="label">Main Description</label>
        <textarea
          name="description"
          value={formData.description}
          onChange={handleChange}
          className="textarea"
        />
      </div>

      <div className="section">
  <h3 className="subtitle">Episodes</h3>
  <div className="episodes-grid">
    {formData.episodes.map((ep, i) => (
      <div key={i} className="episode-card">
        <input
          type="text"
          placeholder="Episode title"
          value={ep.title}
          onChange={(e) => handleEpisodeChange(i, "title", e.target.value)}
          className="input"
        />
        <textarea
          placeholder="Episode description"
          value={ep.description}
          onChange={(e) => handleEpisodeChange(i, "description", e.target.value)}
          className="textarea"
        />
        <div>
          <label className="label">Upload Video:</label>
          <input
            type="file"
            accept="video/*"
            onChange={(e) => handleVideoUpload(i, e.target.files[0])}
            className="file-input"
          />
          {ep.videoUrl && (
            <video className="video-preview" controls>
              <source src={ep.videoUrl} type="video/mp4" />
            </video>
          )}
        </div>
      </div>
    ))}
  </div>

  {!formData.completed && (
    <button onClick={addEpisode} className="btn add-btn">
      + Add Episode
    </button>
  )}
</div>


      <div className="actions">
        <button onClick={saveChanges} className="btn save-btn">
          Save
        </button>
        {!formData.completed && (
          <button onClick={markComplete} className="btn complete-btn">
            Complete
          </button>
        )}
      </div>
    </div>
  );
}
