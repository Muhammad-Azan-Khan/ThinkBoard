import React from 'react'
import { Link } from 'react-router'
import { formatDate } from '../lib/formatedate'
import { PenSquareIcon, Trash2Icon } from "lucide-react";
import api from "../lib/axios";
import toast from "react-hot-toast";

const NoteCard = ({ note, setNotes }) => {

    const handleDelete = async (e, id) => {
        e.preventDefault(); 
    
        if (!window.confirm("Are you sure you want to delete this note?")) return;
    
        try {
          await api.delete(`/notes/${id}`);
          setNotes((prev) => prev.filter((note) => note._id !== id)); 
          toast.success("Note deleted successfully");
        } catch (error) {
          console.log("Error in handleDelete", error);
          toast.error("Failed to delete note");
        }
      };
  return (
    <Link
      to={`/note/${note._id}`}
      className="card bg-zinc-900 border-t-4 border-solid border-[#00FF9D] text-zinc-100 
      hover:bg-zinc-800 transition-all duration-200"
    >
      <div className="card-body">
        <h3 className="card-title text-zinc-100">{note.title}</h3>
        <p className="text-zinc-400 line-clamp-3">{note.content}</p>
        <div className="card-actions justify-between items-center mt-4">
          <span className="text-sm text-zinc-500">
            {formatDate(new Date(note.createdAt))}
          </span>
          <div className="flex items-center gap-1">
            <PenSquareIcon className="size-4 text-zinc-400" />
            <button
              className="btn btn-ghost btn-xs text-error"
              onClick={(e) => handleDelete(e, note._id)}
            >
              <Trash2Icon className="size-4" />
            </button>
          </div>
        </div>
      </div>
    </Link>
  )
}

export default NoteCard