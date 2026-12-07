import { Link, useNavigate } from "react-router-dom";
import {
  User,
  Mail,
  GraduationCap,
  Phone,
  CalendarDays,
  LogOut,
  Search,
  Package,
  ArrowRight,
  ShieldCheck,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";

export default function Profile() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  if (!user) return null;

  // Logout Handler

  const handleLogout = () => {
    logout();
    navigate("/login", { replace: true });
  };

  // Profile Information

  const initials = user.name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((name) => name.charAt(0).toUpperCase())
    .join("");

  const joinedDate = user.createdAt
    ? new Date(user.createdAt).toLocaleDateString("en-GB", {
        month: "long",
        year: "numeric",
      })
    : "Not available";

  const profileDetails = [
    {
      label: "Full name",
      value: user.name,
      icon: User,
    },
    {
      label: "Email address",
      value: user.email,
      icon: Mail,
    },
    {
      label: "Student ID",
      value: user.studentId,
      icon: GraduationCap,
    },
    {
      label: "Phone number",
      value: user.phone || "Not provided",
      icon: Phone,
    },
    {
      label: "Member since",
      value: joinedDate,
      icon: CalendarDays,
    },
  ];

  // Profile Page

  return (
    <div className="min-h-[80vh] bg-[#FBF9F5] px-4 py-10 sm:py-14">
      <div className="max-w-5xl mx-auto">

        {/* Page Header */}

        <div className="mb-8">
          <span className="text-xs font-semibold tracking-widest text-[#0C4E55]">
            MY ACCOUNT
          </span>

          <h1 className="text-3xl sm:text-4xl font-bold text-[#173F43] mt-3">
            My Profile
          </h1>

          <p className="text-sm text-gray-500 mt-2">
            View your account information and manage your FindMe activity.
          </p>
        </div>

        {/* Profile Header */}

        <div className="bg-white border border-[#EAE5DC] rounded-3xl p-6 sm:p-8 shadow-sm mb-6">
          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-5">

            <div className="w-24 h-24 rounded-full bg-[#EAF4F1] flex items-center justify-center text-3xl font-bold text-[#0C4E55] shrink-0">
              {initials}
            </div>

            <div className="flex-1 text-center sm:text-left">
              <h2 className="text-2xl font-bold text-[#173F43]">
                {user.name}
              </h2>

              <p className="text-sm text-gray-500 mt-1 break-all">
                {user.email}
              </p>

              <span className="inline-flex items-center gap-2 mt-3 px-3 py-1.5 rounded-full bg-[#EAF4F1] text-[#0C4E55] text-xs font-semibold capitalize">
                <GraduationCap className="w-4 h-4" />
                {user.role} account
              </span>
            </div>

            <button
              type="button"
              onClick={handleLogout}
              className="flex items-center justify-center gap-2 px-5 py-2.5 border border-red-200 rounded-xl text-red-600 text-sm font-semibold hover:bg-red-50 transition-colors"
            >
              <LogOut className="w-4 h-4" />
              Log out
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

          {/* Personal Information */}

          <div className="lg:col-span-2 bg-white border border-[#EAE5DC] rounded-3xl p-6 sm:p-8 shadow-sm">
            <h2 className="text-xl font-bold text-[#173F43]">
              Personal Information
            </h2>

            <p className="text-sm text-gray-500 mt-1 mb-6">
              Your registered account details.
            </p>

            <div className="divide-y divide-[#EAE5DC]">
              {profileDetails.map((detail) => {
                const Icon = detail.icon;

                return (
                  <div
                    key={detail.label}
                    className="flex items-center gap-4 py-4"
                  >
                    <div className="w-11 h-11 rounded-xl bg-[#EAF4F1] flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5 text-[#0C4E55]" />
                    </div>

                    <div className="min-w-0">
                      <p className="text-xs text-gray-500">
                        {detail.label}
                      </p>

                      <p className="text-sm font-semibold text-[#173F43] mt-1 break-words">
                        {detail.value}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Quick Actions */}

          <div className="space-y-6">
            <div className="bg-white border border-[#EAE5DC] rounded-3xl p-6 shadow-sm">
              <h2 className="text-xl font-bold text-[#173F43] mb-5">
                Quick Actions
              </h2>

              <div className="space-y-3">
                <Link
                  to="/report/lost"
                  className="flex items-center gap-3 p-4 rounded-xl bg-[#FBF9F5] border border-[#EAE5DC] hover:border-[#0C4E55] transition-colors"
                >
                  <Search className="w-5 h-5 text-[#0C4E55] shrink-0" />

                  <span className="flex-1 text-sm font-semibold text-[#173F43]">
                    Report a lost item
                  </span>

                  <ArrowRight className="w-4 h-4 text-[#0C4E55]" />
                </Link>

                <Link
                  to="/report/found"
                  className="flex items-center gap-3 p-4 rounded-xl bg-[#FBF9F5] border border-[#EAE5DC] hover:border-[#0C4E55] transition-colors"
                >
                  <Package className="w-5 h-5 text-[#0C4E55] shrink-0" />

                  <span className="flex-1 text-sm font-semibold text-[#173F43]">
                    Report a found item
                  </span>

                  <ArrowRight className="w-4 h-4 text-[#0C4E55]" />
                </Link>

                <Link
                  to="/items"
                  className="flex items-center gap-3 p-4 rounded-xl bg-[#FBF9F5] border border-[#EAE5DC] hover:border-[#0C4E55] transition-colors"
                >
                  <Search className="w-5 h-5 text-[#0C4E55] shrink-0" />

                  <span className="flex-1 text-sm font-semibold text-[#173F43]">
                    Browse items
                  </span>

                  <ArrowRight className="w-4 h-4 text-[#0C4E55]" />
                </Link>
              </div>
            </div>

            {/* Privacy Notice */}

            <div className="bg-[#EAF4F1] rounded-3xl p-6">
              <ShieldCheck className="w-7 h-7 text-[#0C4E55] mb-3" />

              <h3 className="font-bold text-[#173F43]">
                Account Privacy
              </h3>

              <p className="text-sm text-gray-600 mt-2 leading-relaxed">
                Your personal account information is not displayed
                in public item listings.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}