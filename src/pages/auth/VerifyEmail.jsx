import { useCallback, useEffect, useRef, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { onAuthStateChanged, reload, sendEmailVerification, signOut } from "firebase/auth";
import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  Container,
  Link as MuiLink,
  Typography,
} from "@mui/material";
import EmailOutlinedIcon from "@mui/icons-material/EmailOutlined";
import authService from "../../services/authService";
import { saveAuthSession } from "../../services/authSession";
import {
  firebaseAuth,
  getEmailVerificationSettings,
  getFirebaseAuth,
  isFirebaseConfigured,
} from "../../services/firebase";
import colors from "../../theme/colors";

function VerifyEmail() {
  const location = useLocation();
  const navigate = useNavigate();
  const completionInProgress = useRef(false);
  const [firebaseUser, setFirebaseUser] = useState(null);
  const [authReady, setAuthReady] = useState(!isFirebaseConfigured);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState(
    isFirebaseConfigured
      ? ""
      : "Firebase Authentication is not configured for this site."
  );
  const [message, setMessage] = useState("");
  const email = firebaseUser?.email || location.state?.email || "";

  const completeVerification = useCallback(
    async (user) => {
      if (completionInProgress.current) return;

      completionInProgress.current = true;
      setIsSubmitting(true);
      setError("");
      setMessage("");

      try {
        await reload(user);
        if (!user.emailVerified) {
          setMessage(
            "After clicking the verification link in your email, select Check verification."
          );
          return;
        }

        const response = await authService.verifyFirebaseEmail(
          await user.getIdToken(true)
        );
        const { access, refresh } = response.data.tokens || {};
        if (!access || !refresh) {
          throw new Error("The API did not return a valid login session.");
        }

        saveAuthSession({
          access,
          refresh,
          user: {
            id: response.data.user_id,
            email: response.data.email,
            role: response.data.role,
          },
        });
        await signOut(getFirebaseAuth());
        navigate("/", { replace: true });
      } catch (verificationError) {
        setError(
          verificationError.response?.data?.message ||
            verificationError.message ||
            "Could not confirm your email. Please try again."
        );
      } finally {
        completionInProgress.current = false;
        setIsSubmitting(false);
      }
    },
    [navigate]
  );

  useEffect(() => {
    if (!isFirebaseConfigured || !firebaseAuth) {
      return undefined;
    }

    return onAuthStateChanged(firebaseAuth, (user) => {
      setFirebaseUser(user);
      setAuthReady(true);
      if (user) void completeVerification(user);
    });
  }, [completeVerification]);

  const resendVerification = async () => {
    if (!firebaseUser) return;

    setIsSubmitting(true);
    setError("");
    setMessage("");
    try {
      await sendEmailVerification(
        firebaseUser,
        getEmailVerificationSettings()
      );
      setMessage("A new verification link has been sent to your email.");
    } catch (resendError) {
      setError(resendError.message || "Could not resend the verification link.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Container maxWidth="sm">
      <Box
        sx={{
          minHeight: "100vh",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <Card sx={{ width: "100%", p: 2 }}>
          <CardContent>
            <Box sx={{ mb: 3, textAlign: "center" }}>
              <EmailOutlinedIcon color="primary" sx={{ fontSize: 64 }} />
              <Typography
                variant="h4"
                fontWeight="bold"
                sx={{ color: colors.accent, mb: 2 }}
              >
                SkillScouter
              </Typography>
              <Typography variant="h5">Verify your email</Typography>
              <Typography color="text.secondary" sx={{ mt: 1 }}>
                Open the verification link sent to:
              </Typography>
              <Typography fontWeight="bold" sx={{ mt: 1 }}>
                {email || "your email address"}
              </Typography>
            </Box>

            {error && (
              <Alert severity="error" sx={{ mb: 2 }}>
                {error}
              </Alert>
            )}
            {message && (
              <Alert severity="info" sx={{ mb: 2 }}>
                {message}
              </Alert>
            )}

            {!authReady && (
              <Typography align="center" color="text.secondary">
                Checking your sign-in session…
              </Typography>
            )}

            {authReady && firebaseUser && (
              <>
                <Button
                  fullWidth
                  variant="contained"
                  size="large"
                  onClick={() => completeVerification(firebaseUser)}
                  disabled={isSubmitting}
                  sx={{
                    mt: 1,
                    py: 1.5,
                    backgroundColor: colors.primary,
                    color: colors.white,
                  }}
                >
                  {isSubmitting ? "Checking…" : "Check verification"}
                </Button>
                <Button
                  fullWidth
                  variant="text"
                  onClick={resendVerification}
                  disabled={isSubmitting || firebaseUser.emailVerified}
                  sx={{ mt: 1 }}
                >
                  Resend verification link
                </Button>
              </>
            )}

            {authReady && !firebaseUser && (
              <Alert severity="info">
                If you verified on another device, sign in to continue. Your
                account will be checked against Firebase.
              </Alert>
            )}

            <Typography align="center" sx={{ mt: 2 }}>
              <MuiLink component={Link} to="/signin" underline="hover">
                Go to sign in
              </MuiLink>
            </Typography>
          </CardContent>
        </Card>
      </Box>
    </Container>
  );
}

export default VerifyEmail;
