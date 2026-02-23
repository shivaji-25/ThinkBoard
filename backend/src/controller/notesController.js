import Note from "../models/Note.js";

export async function getAllNotes(req, res) {
  try {
    const Notes = await Note.find();
    res.status(200).json(Notes);
  } catch (error) {
    console.error("error is getAllNotes controller", error);
    res.status(500).json({ message: "Internal Server Error" });
  }
}
export async function getNoteById(req, res) {
  try {
    const { id } = req.params;

    const note = await Note.findById(id);

    if (!note) {
      return res.status(404).json({ message: "Note not found" });
    }

    res.status(200).json(note);
  } catch (error) {
    console.error("Error in getNoteById controller", error);
    res.status(500).json({ message: "Internal server error" });
  }
}

export async function createNote(req, res) {
  try {
    const { title, content } = req.body;
    const newNote = new Note({ title, content });
    const saveNote = await newNote.save();
    res.status(201).json({ saveNote });
  } catch (error) {
    console.error("Error in createNote controller", error);
    res.status(500).json({ message: "Internal server error" });
  }
}

export async function updateNote(req, res) {
  try{
    const {title,content}=req.body;
    const updatedNote = await Note.findByIdAndUpdate(
      req.params.id,
      {
        title,
        content,
      },
      {
        new:true,
      }
    );
    if(!updateNote)
      return res.status(400).json({message:"The given id does not exist"});
    res.status(200).json(updateNote);
  }catch(e)
  {
    console.log("Error in updateNote Controller",e);
   res.status(500).json({ message: "Internal Server error" });
  }
}
export async function deleteNote(req, res) {
  try {
    const { id } = req.params;

    const deletedNote = await Note.findByIdAndDelete(id);

    if (!deletedNote) {
      return res.status(404).json({ message: "Note not found" });
    }

    res.status(200).json({
      message: "Note deleted successfully",
      deletedNote,
    });
  } catch (error) {
    console.error("Error in deleteNote controller", error);
    res.status(500).json({ message: "Internal server error" });
  }
}

