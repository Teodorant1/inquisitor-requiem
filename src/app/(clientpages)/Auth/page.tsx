"use client";

import { useState } from "react";
import { useSession, signIn, signOut } from "next-auth/react";
import { api } from "~/trpc/react";
import { useRouter } from "next/navigation";

export default function AuthPage() {
  const router = useRouter();
  const { data: session, status } = useSession();
  const isSessionLoading = status === "loading";

  // Auth view toggles: "signin" | "signup"
  const [view, setView] = useState<"signin" | "signup">("signin");

  // Form State
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  // Custom Sign Up Mutation via tRPC to register credentials in DB
  const signUpMutation = api.post.register.useMutation({
    onSuccess: async () => {
      try {
        // Automatically execute sign-in upon successful DB creation
        const result = await signIn("credentials", {
          redirect: false,
          username: username.trim(),
          password: password.trim(),
        });

        if (result?.error) {
          setErrorMsg(
            "Account built, but auto-login failed. Please sign in manually.",
          );
        } else {
          router.refresh();
          router.push("/");
        }
      } catch (err) {
        setErrorMsg("An unexpected login error occurred.");
      }
    },
    onError: (err) => {
      setErrorMsg(err.message || "Registration failed.");
    },
  });

  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");

    // Submit the structural payload to your tRPC endpoint
    signUpMutation.mutate({
      username: username.trim(),
      email: email.trim(),
      password: password.trim(),
      name: name.trim(),
    });
  };

  // Native NextAuth Sign In
  const handleSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");

    try {
      const result = await signIn("credentials", {
        redirect: false, // Prevents full-page reloads so we can catch custom errors
        username: username.trim(),
        password: password.trim(),
      });

      if (result?.error) {
        setErrorMsg("Invalid credentials matching that protocol.");
      } else {
        router.refresh();
        router.push("/");
      }
    } catch (err) {
      setErrorMsg("Terminal routing failed.");
    }
  };

  // NextAuth Sign Out Execution
  const handleSignOut = async () => {
    await signOut({ redirect: false });
    router.refresh();
  };

  if (isSessionLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gray-950">
        <p className="animate-pulse text-lg text-gray-400">
          Loading neural credentials...
        </p>
      </div>
    );
  }

  // STATE: USER IS ALREADY LOGGED IN -> Show Sign Out
  if (session) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gray-950 px-4 text-white">
        <div className="w-full max-w-md rounded-lg border border-gray-800 bg-gray-900 p-8 text-center shadow-xl">
          <h2 className="mb-2 text-2xl font-bold text-purple-400">
            Active Session
          </h2>
          <p className="mb-6 text-gray-400">
            Signed in as{" "}
            <span className="font-semibold text-white">
              @{session.user?.name}
            </span>
          </p>

          <div className="mb-6 space-y-1 rounded border border-gray-800 bg-gray-950 p-4 text-left font-mono text-xs text-gray-400">
            <p>
              <span className="text-purple-400">Operator:</span>{" "}
              {session.user?.name}
            </p>
            <p>
              <span className="text-purple-400">Email:</span>{" "}
              {session.user?.email}
            </p>
            <p>
              <span className="text-purple-400">ID:</span> {session.user?.id}
            </p>
          </div>

          <button
            onClick={handleSignOut}
            className="w-full rounded bg-red-600 py-2.5 font-medium text-white transition hover:bg-red-700"
          >
            Disconnect Session
          </button>
        </div>
      </div>
    );
  }

  // STATE: LOGGED OUT -> Show Sign In / Sign Up Forms
  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-950 px-4 text-white">
      <div className="w-full max-w-md rounded-lg border border-gray-800 bg-gray-900 p-8 shadow-xl">
        <h2 className="mb-6 text-center text-2xl font-bold text-purple-400">
          {view === "signin" ? "Inquisitor Login" : "Forge New Credentials"}
        </h2>

        {errorMsg && (
          <div className="mb-4 rounded border border-red-800 bg-red-950/50 p-3 text-sm text-red-400">
            {errorMsg}
          </div>
        )}

        <form
          onSubmit={view === "signin" ? handleSignIn : handleSignUp}
          className="space-y-4"
        >
          {view === "signup" && (
            <>
              <div>
                <label className="mb-1 block text-xs tracking-wider text-gray-400 uppercase">
                  Display Name
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full rounded border border-gray-800 bg-gray-950 p-2.5 text-sm focus:border-purple-500 focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs tracking-wider text-gray-400 uppercase">
                  Email
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full rounded border border-gray-800 bg-gray-950 p-2.5 text-sm focus:border-purple-500 focus:outline-none"
                />
              </div>
            </>
          )}

          <div>
            <label className="mb-1 block text-xs tracking-wider text-gray-400 uppercase">
              Username
            </label>
            <input
              type="text"
              required
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full rounded border border-gray-800 bg-gray-950 p-2.5 text-sm focus:border-purple-500 focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs tracking-wider text-gray-400 uppercase">
              Password
            </label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded border border-gray-800 bg-gray-950 p-2.5 text-sm focus:border-purple-500 focus:outline-none"
            />
          </div>

          <button
            type="submit"
            disabled={signUpMutation.isPending}
            className="w-full rounded bg-purple-600 py-2.5 font-medium text-white transition hover:bg-purple-700 disabled:opacity-50"
          >
            {signUpMutation.isPending
              ? "Forging..."
              : view === "signin"
                ? "Access Terminal"
                : "Create Account"}
          </button>
        </form>

        <div className="mt-6 text-center text-sm text-gray-400">
          {view === "signin" ? (
            <p>
              New here?{" "}
              <button
                onClick={() => {
                  setView("signup");
                  setErrorMsg("");
                }}
                className="text-purple-400 hover:underline"
              >
                Create an account
              </button>
            </p>
          ) : (
            <p>
              Already configured?{" "}
              <button
                onClick={() => {
                  setView("signin");
                  setErrorMsg("");
                }}
                className="text-purple-400 hover:underline"
              >
                Sign in instead
              </button>
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
