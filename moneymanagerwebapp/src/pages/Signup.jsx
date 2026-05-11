import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { assets } from "../assets/assets.js";
import Input from "../components/Input.jsx";
import { validateEmail } from "../util/validation.js";
import axiosConfig from "../util/axiosConfig.jsx";
import { API_ENDPOINTS } from "../util/apiEndpoints.js";
import toast from "react-hot-toast";
import { LoaderCircle } from "lucide-react";
import ProfilePhotoSelector from "../components/ProfilePhotoSelector.jsx";
import uploadProfileImage from "../util/uploadProfileImage.js";
import Header from "../components/Header.jsx";

const Signup = () => {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [profilePhoto, setProfilePhoto] = useState(null);

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);

    // ✅ Basic validation
    if (!fullName.trim()) {
      setError("Please enter your full name.");
      setIsLoading(false);
      return;
    }

    if (!validateEmail(email)) {
      setError("Please enter a valid email address.");
      setIsLoading(false);
      return;
    }

    if (!password.trim()) {
      setError("Please enter a password.");
      setIsLoading(false);
      return;
    }

    try {
      // 1️⃣ Upload profile image first (if any)
      let profileImageUrl = "";
      if (profilePhoto) {
        profileImageUrl = await uploadProfileImage(profilePhoto);
      }

      // 2️⃣ Send signup data to backend
      const response = await axiosConfig.post(
        API_ENDPOINTS.REGISTER,
        { fullName, email, password, profileImageUrl },
        {
          headers: {
            Authorization: null, // ensure no token is sent for signup
          },
        },
      );

      if (response.status === 201) {
        toast.success("Account created successfully!");
        navigate("/login");
      } else {
        setError("Something went wrong. Please try again.");
      }
    } catch (err) {
      console.error("Signup error:", err.response || err);
      const msg =
        err.response?.data?.message || err.message || "Something went wrong.";
      setError(msg);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="h-screen w-full flex flex-col">
      <Header />
      <div className="flex-grow w-full relative flex items-center justify-center overflow-hidden">
        <img
          src={assets.login_bg}
          alt="Background"
          className="absolute inset-0 w-full h-full object-cover filter blur-sm"
        />

        <div className="relative z-10 w-full max-w-lg px-6">
          <div className="bg-white bg-opacity-95 backdrop-blur-sm rounded-lg shadow-2xl p-8 max-h-[90vh] overflow-y-auto">
            <h3 className="text-2xl font-semibold text-black text-center mb-2">
              Create An Account
            </h3>
            <p className="text-sm text-slate-700 text-center mb-8">
              Start tracking your spendings by joining with us.
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="flex justify-center mb-6">
                <ProfilePhotoSelector
                  image={profilePhoto}
                  setImage={setProfilePhoto}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <Input
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  label="Full Name"
                  placeholder="John Doe"
                  type="text"
                />

                <Input
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  label="Email Address"
                  placeholder="name@example.com"
                  type="text"
                />

                <div className="col-span-2">
                  <Input
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    label="Password"
                    placeholder="*********"
                    type="password"
                  />
                </div>
              </div>

              {error && (
                <p className="text-red-800 text-sm text-center bg-red-50 p-2 rounded">
                  {error}
                </p>
              )}

              <button
                type="submit"
                disabled={isLoading}
                className={`btn-primary w-full py-3 text-lg font-medium flex items-center justify-center gap-2 ${
                  isLoading ? "opacity-60 cursor-not-allowed" : ""
                }`}
              >
                {isLoading ? (
                  <>
                    <LoaderCircle className="animate-spin w-5 h-5" />
                    Signing Up...
                  </>
                ) : (
                  "SIGN UP"
                )}
              </button>

              <p className="text-sm text-slate-800 text-center mt-6">
                Already have an account?{" "}
                <Link
                  to="/login"
                  className="font-medium text-primary underline hover:text-primary-dark transition-colors"
                >
                  Login
                </Link>
              </p>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Signup;
