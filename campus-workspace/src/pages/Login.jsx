import { useState } from "react";
import { Link, Navigate, useLocation, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useAuth } from "@/context/AuthContext";
import { isInstitutionalEmail, DOMAIN_MESSAGE, readableAuthError } from "@/lib/emailRules";

export default function Login() {
  const { login, logout, resendVerification, canAccessWorkspace } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [info, setInfo] = useState("");
  const [needsVerification, setNeedsVerification] = useState(false);
  const [busy, setBusy] = useState(false);

  if (canAccessWorkspace) {
    return <Navigate to="/dashboard" replace />;
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setInfo("");
    setNeedsVerification(false);

    if (!isInstitutionalEmail(email)) {
      setError(DOMAIN_MESSAGE);
      return;
    }

    setBusy(true);
    try {
      const signedIn = await login(email, password);
      if (signedIn.emailVerified) {
        navigate(location.state?.from || "/dashboard", { replace: true });
      } else {
        setNeedsVerification(true);
      }
    } catch (err) {
      setError(err.code ? readableAuthError(err) : err.message);
    } finally {
      setBusy(false);
    }
  }

  async function handleResend() {
    try {
      await resendVerification();
      setInfo("Verification email sent. Open the link in it, then sign in again.");
      await logout();
      setNeedsVerification(false);
    } catch (err) {
      setError(readableAuthError(err));
    }
  }

  async function handleUseAnother() {
    await logout();
    setNeedsVerification(false);
  }

  return (
    <div className="mx-auto max-w-md">
      <Card>
        <CardHeader>
          <CardTitle className="text-2xl">Sign in</CardTitle>
          <CardDescription>Use your institutional email address.</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4" noValidate>
            {location.state?.from && !error && !needsVerification && (
              <Alert>
                <AlertDescription>Please sign in to open that page.</AlertDescription>
              </Alert>
            )}
            {info && (
              <Alert variant="success">
                <AlertDescription>{info}</AlertDescription>
              </Alert>
            )}
            {error && (
              <Alert variant="destructive">
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}
            {needsVerification && (
              <Alert variant="destructive">
                <AlertDescription className="space-y-3">
                  <p>Your email address has not been verified yet. Check your inbox (and spam folder) for the verification link.</p>
                  <div className="flex flex-wrap gap-2">
                    <Button type="button" size="sm" variant="outline" onClick={handleResend}>
                      Resend email
                    </Button>
                    <Button type="button" size="sm" variant="ghost" onClick={handleUseAnother}>
                      Use another account
                    </Button>
                  </div>
                </AlertDescription>
              </Alert>
            )}

            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                autoComplete="email"
                placeholder="name@iiuc.ac.bd"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                type="password"
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            <Button type="submit" className="w-full" disabled={busy}>
              {busy ? "Signing in…" : "Sign in"}
            </Button>
          </form>

          <p className="mt-5 text-center text-sm text-muted-foreground">
            No account yet?{" "}
            <Link to="/register" className="font-medium text-primary underline-offset-4 hover:underline">
              Register
            </Link>
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
