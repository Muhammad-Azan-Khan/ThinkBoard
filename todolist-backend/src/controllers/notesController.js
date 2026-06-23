import Note from "../models/Note.js";

export async function getAllNotes(_, res) {
  try {
    const notes = await Note.find().sort({createdAt: -1});
    res.status(200).json(notes);
  } catch (error) {
    console.error("Error in fetching notes:", error);
    res.status(500).json({ message: "Internal Server Error" });
  }
}

export async function createNote(req, res) {
  try {
    const { title, content } = req.body;
    const newNote = new Note({ title, content });             

   const savedNote = await newNote.save();
    res.status(201).json(savedNote);
  } catch (error) {
    console.error("Error in creating notes:", error);
    res.status(500).json({ message: "Internal Server Error" });
  }
}

export async function updateNote (req, res) {
    try {
      const { title, content } = req.body;
      
      const updatedNote = await Note.findByIdAndUpdate(
        req.params.id,
        { title, content },
        { returnDocument: 'after' } 
      );
  
      if (!updatedNote) {
        return res.status(404).json({ message: "Note not found" });
      }
  
      res.status(200).json({ message: "Note Updated Successfully" });
    } catch (error) {
      console.error("Error in updating notes:", error);
      res.status(500).json({ message: "Internal Server Error" });
    }
  }

export async function deleteNote  (req, res)  {
    try {
        const savedDeletedNote = await Note.findByIdAndDelete(req.params.id);

        if(!savedDeletedNote){
            return res.status(404).json({message:"Note not found"});
        }
        res.status(200).json({ message: "Note Deleted Successfully" });

    } catch (error) {
         console.error("Error in deleting notes:", error);
      res.status(500).json({ message: "Internal Server Error" });
    
    }
};

export async function getNoteById (req,res){

    try {
        const note = await Note.findById(req.params.id);
        if(!note){
            return res.status(404).json({message:"Note not found"});
        }
        res.status(200).json(note);

    } catch (error) {
        console.error("Error in finding Note:", error);
      res.status(500).json({ message: "Internal Server Error" });
    }


}