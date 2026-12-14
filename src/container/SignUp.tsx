import AuthImage from "../component/AuthImage";
import carSignUp from "../assets/carSignUp.png";
import { useState } from "react";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { doc, setDoc } from "firebase/firestore";
import { auth, db } from "../firebase";
import { Link, useNavigate } from "react-router-dom";

function SignUp() {
  const navigate = useNavigate();
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  async function handleSubmit(e: React.SubmitEvent) {
    e.preventDefault();

    if (password !== confirmPassword) {
      alert("Passwords do not match!");
      return;
    }

    try {
      // 1. Create the user account
      const userCredential = await createUserWithEmailAndPassword(
        auth,
        email,
        password,
      );

      // 2. Get the user's UID
      const user = userCredential.user;

      // 3. Save user information in Firestore
      await setDoc(doc(db, "users", user.uid), {
        fullName: fullName,
        email: email,
        phone: phone,
      });
      navigate("/");

      alert("Account created successfully!");
    } catch (error) {
      console.error(error);
      alert("Something went wrong. Please try again.");
    }
  }

  return (
    <div className="min-h-screen bg-[#fbf9f5] flex items-center justify-center p-6">
      <div className="max-w-5xl w-full flex flex-col md:flex-row gap-8">
        {/* Image Side */}
        <AuthImage
          imageSrc={carSignUp}
          altText="Car on the road"
          title="Your Road Starts Here."
        />

        {/* SignUp Side */}
        <div className="bg-white rounded-2xl p-8 shadow-sm border border-black/5 flex-1">
          <h1 className="font-bold text-3xl text-[#0f2a44]">
            Create Your Account
          </h1>
          <p className="text-gray-500 mt-2 mb-8">It only takes a minute.</p>

          <form className="flex flex-col" onSubmit={handleSubmit}>
            <label
              htmlFor="fullName"
              className="text-sm font-medium text-gray-700 mb-2"
            >
              Full Name
            </label>
            <input
              id="fullName"
              name="fullName"
              type="text"
              placeholder="Enter your full name"
              required
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              className="w-full rounded-xl bg-gray-50 border border-gray-200 p-3.5 mb-4 outline-none focus:bg-white focus:border-amber-500"
            />

            <label
              htmlFor="email"
              className="text-sm font-medium text-gray-700 mb-2"
            >
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              placeholder="Enter your email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-xl bg-gray-50 border border-gray-200 p-3.5 mb-4 outline-none focus:bg-white focus:border-amber-500"
            />

            <label
              htmlFor="phone"
              className="text-sm font-medium text-gray-700 mb-2"
            >
              Phone Number
            </label>
            <input
              id="phone"
              name="phone"
              type="tel"
              placeholder="Enter your phone number"
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full rounded-xl bg-gray-50 border border-gray-200 p-3.5 mb-4 outline-none focus:bg-white focus:border-amber-500"
            />

            <label
              htmlFor="password"
              className="text-sm font-medium text-gray-700 mb-2"
            >
              Password
            </label>
            <input
              id="password"
              name="password"
              type="password"
              placeholder="Create a password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded-xl bg-gray-50 border border-gray-200 p-3.5 mb-4 outline-none focus:bg-white focus:border-amber-500"
            />

            <label
              htmlFor="confirmPassword"
              className="text-sm font-medium text-gray-700 mb-2"
            >
              Confirm Password
            </label>
            <input
              id="confirmPassword"
              name="confirmPassword"
              type="password"
              placeholder="Confirm your password"
              required
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className="w-full rounded-xl bg-gray-50 border border-gray-200 p-3.5 mb-6 outline-none focus:bg-white focus:border-amber-500"
            />

            <button
              type="submit"
              className="w-full bg-amber-500 hover:bg-amber-600 text-white font-semibold py-3.5 rounded-xl transition cursor-pointer"
            >
              Create Account
            </button>

            <p className="mt-6 text-center text-sm text-gray-600">
              Already have an account?{" "}
              <Link
                to="/login"
                className="text-amber-600 font-semibold hover:underline"
              >
                Login
              </Link>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}

export default SignUp;
