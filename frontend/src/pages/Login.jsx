import React from "react";

const Login = () => {
  return (
    <section className="flex items-center justify-center min-h-screen bg-gray-100">
      <div className="w-full max-w-md bg-white shadow-lg rounded-lg px-10 py-12">
        <h3 className="text-2xl font-semibold text-gray-800 text-center mb-8">
          Sign Up
        </h3>

        <div className="space-y-5">
          <input
            type="text"
            placeholder="Enter your Name"
            className="w-full px-4 py-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:outline-none"
              required/>

          <input
            type="email"
            placeholder="Enter your Email"
            className="w-full px-4 py-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:outline-none"
         required />

          <input
            type="password"
            placeholder="Enter your Password"
            className="w-full px-4 py-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:outline-none"
          required/>
        </div>

        <button className="w-full bg-black hover:bg-blue-700 text-white py-3 mt-6 rounded-md font-medium transition-all">
          Continue
        </button>

        <p className="text-center text-gray-600 mt-4">
          Already have an account?{" "}
          <span className="text-blue-600 hover:underline cursor-pointer">
            Login
          </span>
        </p>

        <div className="flex items-start gap-2 mt-6 text-sm text-gray-500">
          <input
            type="checkbox"
            id="terms"
            className="mt-1 accent-blue-600"
          />
          <label htmlFor="terms" className="leading-tight">
            By continuing, I agree to the{" "}
            <span className="text-blue-600 hover:underline cursor-pointer">
              Terms of Use
            </span>{" "}
            &{" "}
            <span className="text-blue-600 hover:underline cursor-pointer">
              Privacy Policy
            </span>
            .
          </label>
        </div>
      </div>
    </section>
  );
};

export default Login;
