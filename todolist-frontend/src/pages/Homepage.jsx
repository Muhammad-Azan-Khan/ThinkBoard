import React from 'react'
import Navbar from '../Components/Navbar'
import { useState, useEffect } from 'react'
import axios from "axios"
import toast from "react-hot-toast"
import NoteCard from '../Components/NoteCard'
import { ClipboardCopyIcon } from 'lucide-react'

const Homepage = () => {
  
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    document.title = "ThinkBoard | Home";
  }, []);
  
  useEffect(() => {
        const fetchNotes = async () => {
            try {
                const res = await axios.get("http://localhost:5001/api/notes");
                setNotes(res.data);
                console.log(res.data);
            } catch (error) {
                console.log("Error in fetching data");
                toast.error("Failed to load notes");
            } finally {
                setLoading(false);
            }
        };

        fetchNotes();
  }, [])
  
  return (
    <div className="min-h-screen bg-black">
        <Navbar />

        <div className="max-w-7xl mx-auto p-4 mt-6">
           
            {loading && <div className="text-center text-[#00FF9D] py-10">Loading notes...</div>}
          
            {!loading && notes.length > 0 && (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {notes.map((note) => (
                        <NoteCard key={note._id} note={note} setNotes={setNotes} />
                    ))}                
                </div>
            )}

            {!loading && notes.length === 0 && (
                <div className="flex flex-col items-center justify-center text-center py-20 px-4 border border-dashed border-zinc-800 rounded-2xl bg-zinc-900/50 max-w-md mx-auto mt-12">
                    <div className="p-4 bg-zinc-900 rounded-full border border-zinc-800 mb-4 text-[#00FF9D] shadow-[0_0_15px_rgba(0,255,157,0.1)]">
                        <ClipboardCopyIcon className="size-8" />
                    </div>
                    <h3 className="text-xl font-bold text-zinc-100 mb-1">No notes saved</h3>
                    <p className="text-sm text-zinc-400 max-w-xs">
                        Your thought canvas is looking empty. Start adding your brilliant ideas!
                    </p>
                </div>
            )}
        </div>
    </div>
  )
}

export default Homepage