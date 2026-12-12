import carLogin from "../src/assets/carLogin.png";
import { useState } from "react";
function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    console.log("Email:", email, "Password:", password);
  }
  return (
    //main page
    <div className="min-h-screen bg-[#fbf9f5] flex items-center justify-center p-6">
      {/*Main container*/}
      <div className="max-w-5xl w-full flex flex-col md:flex-row gap-8">
        {/*image-side*/}
        <div className="relative rounded-2xl h-[500px] flex-1 overflow-hidden">
          <img
            src={carLogin}
            alt="carPhoto"
            className="w-full h-full object-cover"
          />
          <h2 className="absolute bottom-8 left-8 text-3xl font-bold text-white">
            Your Road Starts Here.
          </h2>
        </div>
        {/*Login-side*/}
        <div className="bg-white rounded-2xl p-8 shadow-sm flex-1">
          <h1 className="font-bold text-3xl text-[#0f2a44]">Welcome Back</h1>
          <p className="text-gray-500 mt-2 mb-8">Log in to book your car.</p>

          <form onSubmit={handleSubmit} className="flex flex-col">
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
              className="w-full bg-amber-500 text-white rounded-xl py-3.5 hover:bg-amber-600 font-semibold transition cursor-pointer"
            >
              Login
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
