import { Link } from "react-router-dom";

export default function SignUpForm({ HandleSignUp, error }) {
  return (
    <div className="flex h-screen items-center justify-center bg-[#1f1f1f]">
      <form
        onSubmit={HandleSignUp}
        className="flex w-full max-w-md flex-col gap-3 rounded-2xl bg-stone-700 p-6 text-white shadow-xl"
      >
        <h1 className="text-center text-2xl font-bold">Sign Up</h1>

        <label className="text-sm text-gray-300">Email</label>
        <input
          type="text"
          name="email"
          className="h-10 rounded-lg bg-gray-200 px-3 text-black outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="Enter your email"
          required
        />

        <label className="text-sm text-gray-300">Password</label>
        <input
          type="password"
          name="password"
          className="h-10 rounded-lg bg-gray-200 px-3 text-black outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="Enter your password"
          required
        />

        {error && <p className="text-sm text-red-400">{error}</p>}

        <div className="mt-4 flex items-center justify-between">
          <Link
            to="/login"
            className="text-sm text-blue-400 hover:text-blue-300"
          >
            Already have account?
          </Link>

          <button
            type="submit"
            className="rounded-lg bg-blue-500 px-4 py-2 font-medium hover:bg-blue-600"
          >
            Sign Up
          </button>
        </div>
      </form>
    </div>
  );
}
