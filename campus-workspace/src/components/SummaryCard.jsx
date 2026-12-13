import { Card, CardContent, CardDescription, CardHeader } from "@/components/ui/card";

export default function SummaryCard({ label, value, hint }) {
  return (
    <Card>
      <CardHeader className="pb-2">
        <CardDescription>{label}</CardDescription>
      </CardHeader>
      <CardContent>
        <p className="truncate text-2xl font-semibold" title={String(value)}>{value}</p>
        {hint && <p className="mt-1 text-sm text-muted-foreground">{hint}</p>}
      </CardContent>
    </Card>
  );
}
