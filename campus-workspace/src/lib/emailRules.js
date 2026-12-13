// Accepts name@ac.bd and name@dept.ac.bd style addresses.
// The same rule is enforced again in firestore.rules.
export function isInstitutionalEmail(email) {
  if (!email) return false;
  const value = email.trim().toLowerCase();
  const pattern = /^[^\s@]+@([a-z0-9-]+\.)*ac\.bd$/;
  return pattern.test(value);
}

export const DOMAIN_MESSAGE =
  "Only institutional email addresses ending in ac.bd are allowed (for example student@iiuc.ac.bd).";

// Turns Firebase error codes into text a student can act on.
export function readableAuthError(error) {
  switch (error?.code) {
    case "auth/email-already-in-use":
      return "An account with this email already exists. Try signing in instead.";
    case "auth/invalid-email":
      return "That email address is not valid.";
    case "auth/weak-password":
      return "Password is too weak. Use at least 6 characters.";
    case "auth/invalid-credential":
    case "auth/wrong-password":
    case "auth/user-not-found":
      return "Email or password is incorrect.";
    case "auth/too-many-requests":
      return "Too many attempts. Wait a few minutes and try again.";
    case "auth/network-request-failed":
      return "Network problem. Check your connection and try again.";
    default:
      return "Something went wrong. Please try again.";
  }
}
