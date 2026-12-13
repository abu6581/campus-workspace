import { Link } from "react-router-dom";
import PageHeading from "@/components/PageHeading";
import SummaryCard from "@/components/SummaryCard";
import { Button } from "@/components/ui/button";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useAuth } from "@/context/AuthContext";
import { useNotes } from "@/hooks/useNotes";

export default function Dashboard() {
  const { user } = useAuth();
  const { notes, loading, error } = useNotes(user.uid);

  const latest = notes[0];
  const recent = notes.slice(0, 3);
  const name = user.email.split("@")[0];

  return (
    <div>
      <PageHeading title={`Welcome, ${name}`} subtitle="Here is a quick look at your workspace.">
        <Button asChild>
          <Link to="/notes">Go to My Notes</Link>
        </Button>
      </PageHeading>

      {error && (
        <Alert variant="destructive" className="mb-6">
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        <SummaryCard
          label="Total notes"
          value={loading ? "…" : notes.length}
          hint={notes.length === 1 ? "note saved" : "notes saved"}
        />
        <SummaryCard
          label="Latest note"
          value={loading ? "…" : latest ? latest.title : "None yet"}
          hint={latest ? "Most recently added" : "Add your first note to see it here"}
        />
      </div>

      <Card className="mt-6">
        <CardHeader>
          <CardTitle>Recent notes</CardTitle>
          <CardDescription>Your three newest entries.</CardDescription>
        </CardHeader>
        <CardContent>
          {loading ? (
            <p className="text-sm text-muted-foreground">Loading…</p>
          ) : recent.length === 0 ? (
            <p className="text-sm text-muted-foreground">
              You have no notes yet.{" "}
              <Link to="/notes" className="font-medium text-primary underline-offset-4 hover:underline">
                Write one now
              </Link>
              .
            </p>
          ) : (
            <ul className="divide-y">
              {recent.map((note) => (
                <li key={note.id} className="py-3 first:pt-0 last:pb-0">
                  <p className="font-medium">{note.title}</p>
                  <p className="line-clamp-1 text-sm text-muted-foreground">{note.content || "No content"}</p>
                </li>
              ))}
            </ul>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
