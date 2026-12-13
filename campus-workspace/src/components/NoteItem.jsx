import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

function formatDate(timestamp) {
  if (!timestamp?.toDate) return "Saving…"; // server time not back yet
  return timestamp.toDate().toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export default function NoteItem({ note, onEdit, onDelete }) {
  const [confirming, setConfirming] = useState(false);

  return (
    <Card>
      <CardHeader>
        <CardTitle className="break-words">{note.title}</CardTitle>
        <CardDescription>{formatDate(note.createdAt)}</CardDescription>
      </CardHeader>
      <CardContent>
        {note.content ? (
          <p className="whitespace-pre-wrap break-words text-sm">{note.content}</p>
        ) : (
          <p className="text-sm italic text-muted-foreground">No content</p>
        )}

        <div className="mt-4 flex flex-wrap items-center gap-2">
          {confirming ? (
            <>
              <span className="text-sm text-muted-foreground">Delete this note?</span>
              <Button size="sm" variant="destructive" onClick={() => onDelete(note.id)}>
                Yes, delete
              </Button>
              <Button size="sm" variant="outline" onClick={() => setConfirming(false)}>
                Keep it
              </Button>
            </>
          ) : (
            <>
              <Button size="sm" variant="outline" onClick={() => onEdit(note)}>
                Edit
              </Button>
              <Button size="sm" variant="ghost" onClick={() => setConfirming(true)}>
                Delete
              </Button>
            </>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
