import { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import {
  Mail,
  LockKeyhole,
  Eye,
  EyeOff,
  ArrowRight,
  ShieldCheck,
  LoaderCircle,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";
import logoImg from "../assets/logo.png";

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  // Login Form Submission

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (submitting) return;

    setError("");
    setSubmitting(true);

    try {
      await login(email.trim(), password);

      const from = location.state?.from;
      const destination = from
        ? `${from.pathname}${from.search || ""}${from.hash || ""}`
        : "/profile";

      navigate(destination, { replace: true });
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to log in. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  };

  // Login Page

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 py-12 bg-[#FBF9F5]">
      <div className="w-full max-w-md">

        {/* Page Header */}

        <div className="text-center mb-8">
          <img
            src={logoImg}
            alt="FindMe"
            className="h-16 w-auto mx-auto mb-5 object-contain"
          />

          <span className="text-xs font-semibold tracking-widest text-[#0C4E55]">
            WELCOME BACK
          </span>

          <h1 className="text-3xl font-bold text-[#173F43] mt-3">
            Log in to FindMe
          </h1>

          <p className="text-sm text-gray-500 mt-3">
            Connect with your campus and recover what matters.
          </p>
        </div>

        {/* Login Form */}

        <div className="bg-white border border-[#EAE5DC] rounded-3xl p-6 sm:p-8 shadow-sm">
          <form onSubmit={handleSubmit} className="space-y-5">

            <div>
              <label
                htmlFor="email"
                className="block text-sm font-semibold text-[#173F43] mb-2"
              >
                Email address
              </label>

              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />

                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  placeholder="Enter your email"
                  autoComplete="email"
                  required
                  className="w-full pl-12 pr-4 py-3 rounded-xl border border-[#EAE5DC] bg-[#FBF9F5] text-sm outline-none focus:ring-2 focus:ring-[#0C4E55]/20 focus:border-[#0C4E55]"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="password"
                className="block text-sm font-semibold text-[#173F43] mb-2"
              >
                Password
              </label>

              <div className="relative">
                <LockKeyhole className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />

                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  placeholder="Enter your password"
                  autoComplete="current-password"
                  required
                  className="w-full pl-12 pr-12 py-3 rounded-xl border border-[#EAE5DC] bg-[#FBF9F5] text-sm outline-none focus:ring-2 focus:ring-[#0C4E55]/20 focus:border-[#0C4E55]"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={
                    showPassword ? "Hide password" : "Show password"
                  }
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-[#0C4E55]"
                >
                  {showPassword ? (
                    <EyeOff className="w-5 h-5" />
                  ) : (
                    <Eye className="w-5 h-5" />
                  )}
                </button>
              </div>
            </div>

            {/* Error Message */}

            {error && (
              <div
                role="alert"
                className="bg-red-50 border border-red-200 text-red-600 text-sm rounded-xl p-3"
              >
                {error}
              </div>
            )}

            {/* Submit Button */}

            <button
              type="submit"
              disabled={submitting}
              className="w-full flex items-center justify-center gap-2 bg-[#0C4E55] hover:bg-[#173F43] text-white font-semibold py-3.5 rounded-xl transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {submitting ? (
                <>
                  <LoaderCircle className="w-5 h-5 animate-spin" />
                  Logging in...
                </>
              ) : (
                <>
                  Log in
                  <ArrowRight className="w-5 h-5" />
                </>
              )}
            </button>
          </form>

          {/* Registration Link */}

          <p className="text-center text-sm text-gray-500 mt-6">
            Don't have an account?{" "}
            <Link
              to="/register"
              state={location.state}
              className="font-semibold text-[#0C4E55] hover:underline"
            >
              Create an account
            </Link>
          </p>
        </div>

        {/* Privacy Notice */}

        <div className="flex items-center justify-center gap-2 mt-6 text-xs text-gray-500">
          <ShieldCheck className="w-4 h-4 text-[#0C4E55]" />
          Your password is never publicly displayed.
        </div>

        <div className="text-center mt-5">
          <Link
            to="/"
            className="text-sm text-[#0C4E55] hover:underline"
          >
            Back to home
          </Link>
        </div>
      </div>
    </div>
  );
}
