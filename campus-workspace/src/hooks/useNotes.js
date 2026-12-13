import { useEffect, useState } from "react";
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  onSnapshot,
  query,
  serverTimestamp,
  updateDoc,
  where,
} from "firebase/firestore";
import { db } from "@/lib/firebase";

const notesRef = collection(db, "notes");

export function useNotes(uid) {
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!uid) return;

    // only this user's documents are requested
    const q = query(notesRef, where("userId", "==", uid));
    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        const list = snapshot.docs.map((d) => ({ id: d.id, ...d.data() }));
        // sorted here so no composite index is needed
        list.sort((a, b) => (b.createdAt?.toMillis?.() ?? Infinity) - (a.createdAt?.toMillis?.() ?? Infinity));
        setNotes(list);
        setLoading(false);
        setError("");
      },
      () => {
        setError("Could not load your notes. Check your connection and refresh.");
        setLoading(false);
      }
    );
    return unsubscribe;
  }, [uid]);

  function addNote({ title, content }) {
    return addDoc(notesRef, {
      title,
      content,
      userId: uid,
      createdAt: serverTimestamp(),
    });
  }

  function updateNote(id, { title, content }) {
    return updateDoc(doc(db, "notes", id), { title, content });
  }

  function removeNote(id) {
    return deleteDoc(doc(db, "notes", id));
  }

  return { notes, loading, error, addNote, updateNote, removeNote };
}
