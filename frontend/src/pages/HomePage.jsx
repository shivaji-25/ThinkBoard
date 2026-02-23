import RateLimiterUI from "../components/RatelimitedUi.jsx";
import Navbar from "../components/Navbar.jsx";
import toast from "react-hot-toast";
import { useState, useEffect } from "react";
import axios from "axios";
import api from "../libs/axios.js";
import NoteCard from "../components/NoteCard.jsx";
// import NotesNotFound from "../components/NotesNotFound";

export default function HomePage() {
  const [isRateLimited, setIsRateLimited] = useState(false);
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchNotes = async () => {
      try {
        const res = await axios.get("http://localhost:5001/api/notes");
        setNotes(res.data);
        setIsRateLimited(false);
        
      } catch (error) {
        console.log("error fetching notes");
        console.log(error.response);
        if (error.response?.status === 429) {
          setIsRateLimited(true);
        } else {
          toast.error("Failed to load notes");
        }
      } finally {
        setLoading(false);
      }
    };
    fetchNotes();
  }, []);

  return (
    <div className="min-h-screen">
      <Navbar />
      {isRateLimited && <RateLimiterUI />}
      <div className="max-w-7xl mx-auto p-4 mt-6">
        {loading && (
          <div className="text-primary py-10">Loading notes...</div>
          )}
          {!loading && notes.length==0 && !isRateLimited &&(
            <NotesNotFound/>
          )}

        {!loading && notes.length > 0 && !isRateLimited && (
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-6">
            {notes.map((note) => (
              <NoteCard
              key={note._id}
              note={note}
              setNotes={setNotes}
              />
              
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
