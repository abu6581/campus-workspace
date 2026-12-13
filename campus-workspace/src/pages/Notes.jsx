import { useState } from "react";
import PageHeading from "@/components/PageHeading";
import NoteForm from "@/components/NoteForm";
import NoteItem from "@/components/NoteItem";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useAuth } from "@/context/AuthContext";
import { useNotes } from "@/hooks/useNotes";

export default function Notes() {
  const { user } = useAuth();
  const { notes, loading, error, addNote, updateNote, removeNote } = useNotes(user.uid);

  const [editing, setEditing] = useState(null); // the note being edited, or null
  const [message, setMessage] = useState("");
  const [actionError, setActionError] = useState("");

  async function handleAdd(data) {
    await addNote(data);
    setActionError("");
    setMessage("Note added.");
  }

  async function handleUpdate(data) {
    await updateNote(editing.id, data);
    setEditing(null);
    setActionError("");
    setMessage("Note updated.");
  }

  async function handleDelete(id) {
    try {
      await removeNote(id);
      if (editing?.id === id) setEditing(null);
      setActionError("");
      setMessage("Note deleted.");
    } catch {
      setMessage("");
      setActionError("The note could not be deleted. Please try again.");
    }
  }

  return (
    <div>
      <PageHeading title="My Notes" subtitle="Add, edit and remove your personal notes." />

      {message && (
        <Alert variant="success" className="mb-4">
          <AlertDescription>{message}</AlertDescription>
        </Alert>
      )}
      {(error || actionError) && (
        <Alert variant="destructive" className="mb-4">
          <AlertDescription>{error || actionError}</AlertDescription>
        </Alert>
      )}

      <div className="grid gap-6 lg:grid-cols-[minmax(0,380px)_1fr]">
        <Card className="h-fit">
          <CardHeader>
            <CardTitle>{editing ? "Edit note" : "New note"}</CardTitle>
          </CardHeader>
          <CardContent>
            <NoteForm
              key={editing?.id ?? "new"}
              initial={editing}
              onSubmit={editing ? handleUpdate : handleAdd}
              onCancel={editing ? () => setEditing(null) : undefined}
            />
          </CardContent>
        </Card>

        <section aria-label="Saved notes" className="space-y-4">
          {loading ? (
            <p className="text-muted-foreground">Loading your notes…</p>
          ) : notes.length === 0 ? (
            <Card>
              <CardContent className="py-10 text-center text-muted-foreground">
                Nothing here yet. Use the form to write your first note.
              </CardContent>
            </Card>
          ) : (
            notes.map((note) => (
              <NoteItem
                key={note.id}
                note={note}
                onEdit={(n) => {
                  setMessage("");
                  setEditing(n);
                }}
                onDelete={handleDelete}
              />
            ))
          )}
        </section>
      </div>
    </div>
  );
}
