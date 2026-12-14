import carLogin from "../src/assets/carLogin.png";
import { useState } from "react";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase";
import AuthImage from "../component/AuthImage";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const userCredential = await signInWithEmailAndPassword(
        auth,
        email,
        password,
      );

      console.log("Logged in user :", userCredential.user.uid);
      window.location.href = "/home";
    } catch (error) {
      setError("Email or Password is incorrect.");
    } finally {
      setLoading(false);
    }
  }
  return (
    //main page
    <div className="min-h-screen bg-[#fbf9f5] flex items-center justify-center p-6">
      {/*Main container*/}
      <div className="max-w-5xl w-full flex flex-col md:flex-row gap-8">
        {/*image-side*/}
        <AuthImage
          imageSrc={carLogin}
          altText="Car on the road"
          title="Your Road Starts Here"
        />
        {/*Login-side*/}
        <div className="bg-white rounded-2xl p-8 shadow-sm flex-1">
          <h1 className="font-bold text-3xl text-[#0f2a44]">Welcome Back</h1>
          <p className="text-gray-500 mt-2 mb-8">Log in to book your car.</p>

          <form onSubmit={handleSubmit} className="flex flex-col">
            {error && <p className="text-red-500 text-sm mb-4">{error}</p>}

            <label className="text-sm font-medium text-gray-700 mb-2">
              Email
            </label>
            <input
              type="email"
              placeholder="e.g. sarah@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full rounded-xl bg-gray-50 border border-gray-200 p-3.5 mb-4 outline-none focus:bg-white focus:border-amber-500"
            />

            <label className="text-sm font-medium text-gray-700 mb-2">
              Password
            </label>
            <input
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full rounded-xl bg-gray-50 border border-gray-200 p-3.5  outline-none focus:bg-white focus:border-amber-500"
            />
            <a
              //link forgotpassword Page
              href="# "
              className="text-sm text-amber-600 hover:underline text-right mt-2 mb-6 font-medium"
            >
              Forgot password?
            </a>
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-amber-500 text-white rounded-xl py-3.5 hover:bg-amber-600 font-semibold transition cursor-pointer"
            >
              {loading ? "Logging in ..." : "Login"}
            </button>
            <p className="mt-6 text-center text-sm text-gray-600">
              New here?{" "}
              <a
                //link sign-up Page
                href="#"
                className="text-amber-600 font-semibold hover:underline cursor-pointer"
              >
                Sign up
              </a>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Login;
