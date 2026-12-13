import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { useAuth } from "@/context/AuthContext";

const highlights = [
  {
    title: "Sign in with your university email",
    text: "Accounts are limited to ac.bd addresses and must be verified before you can enter.",
  },
  {
    title: "Keep notes in one place",
    text: "Write lecture notes, lab reminders and deadlines. Edit or delete them whenever you like.",
  },
  {
    title: "Private by default",
    text: "Each note belongs to your account. Nobody else can open, change or remove it.",
  },
];

export default function Home() {
  const { canAccessWorkspace } = useAuth();

  return (
    <div>
      <section className="relative overflow-hidden rounded-xl">
  {/* cartoon filter: rong ke kom kore shade e bhag kore */}
<svg width="0" height="0" className="absolute" aria-hidden="true">
  <filter id="cartoon">
    <feComponentTransfer>
      <feFuncR type="discrete" tableValues="0 0.2 0.4 0.6 0.8 1" />
      <feFuncG type="discrete" tableValues="0 0.2 0.4 0.6 0.8 1" />
      <feFuncB type="discrete" tableValues="0 0.2 0.4 0.6 0.8 1" />
    </feComponentTransfer>
  </filter>
</svg>

<div className="hero-bg absolute inset-0" />

<span className="cloud" style={{ top: "10%", width: 130, height: 34, animationDuration: "40s" }} />
<span className="cloud" style={{ top: "26%", width: 90, height: 26, animationDuration: "55s", animationDelay: "-22s" }} />
<span className="cloud" style={{ top: "6%", width: 170, height: 44, animationDuration: "70s", animationDelay: "-45s" }} />

<svg className="bird" viewBox="0 0 40 20" style={{ top: "18%", animationDuration: "18s" }} aria-hidden="true">
  <path d="M2 14 Q10 2 20 12 Q30 2 38 14" fill="none" stroke="#1f2937" strokeWidth="3" strokeLinecap="round" />
</svg>
<svg className="bird" viewBox="0 0 40 20" style={{ top: "30%", animationDuration: "26s", animationDelay: "-9s" }} aria-hidden="true">
  <path d="M2 14 Q10 2 20 12 Q30 2 38 14" fill="none" stroke="#1f2937" strokeWidth="3" strokeLinecap="round" />
</svg>

<div className="absolute inset-0 bg-black/55" />
  <div className="relative max-w-2xl px-6 py-16 text-white md:px-12 md:py-24">
    <h1 className="text-3xl font-semibold leading-tight md:text-5xl">
      A quiet place for your course notes
    </h1>
    <p className="mt-4 text-lg text-white/85">
      Campus Workspace is a small online notebook for students and staff of the department.
      Sign in with your institutional email and keep your notes safe and organised.
    </p>

    <div className="mt-8 flex flex-wrap gap-3">
      {canAccessWorkspace ? (
        <Button asChild size="lg" className="bg-white text-primary hover:bg-white/90">
          <Link to="/dashboard">Open dashboard</Link>
        </Button>
      ) : (
        <>
          <Button asChild size="lg" className="bg-white text-primary hover:bg-white/90">
            <Link to="/login">Sign in</Link>
          </Button>
          <Button
            asChild
            size="lg"
            variant="outline"
            className="border-white bg-transparent text-white hover:bg-white/15"
          >
            <Link to="/register">Create an account</Link>
          </Button>
        </>
      )}
    </div>
  </div>
</section>

      <section className="mt-8 grid gap-4 md:grid-cols-3">
        {highlights.map((item) => (
          <Card key={item.title}>
            <CardHeader>
              <CardTitle>{item.title}</CardTitle>
              <CardDescription>{item.text}</CardDescription>
            </CardHeader>
          </Card>
        ))}
      </section>
    </div>
  );
}
