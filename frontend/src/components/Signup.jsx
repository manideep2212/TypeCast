import { useState } from "react";

function Signup() {
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Signup form submitted", formData);
    // Replace with actual signup logic (API call)
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-black text-cyan-300 font-[Orbitron] px-6">
      <div className="w-full max-w-md p-8 rounded-xl bg-neutral-900 border border-cyan-500 shadow-[0_0_20px_#00ffff80]">
        <h2 className="text-3xl font-bold text-center text-lime-400 mb-6 tracking-widest animate-pulse">
          SIGN UP
        </h2>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block mb-2 text-sm tracking-widest text-lime-400 uppercase">
              Username
            </label>
            <input
              type="text"
              name="username"
              value={formData.username}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 bg-black border border-cyan-500 rounded-lg shadow-[0_0_10px_#00ffff40] focus:outline-none focus:border-lime-400"
            />
          </div>

          <div>
            <label className="block mb-2 text-sm tracking-widest text-lime-400 uppercase">
              Email
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 bg-black border border-cyan-500 rounded-lg shadow-[0_0_10px_#00ffff40] focus:outline-none focus:border-lime-400"
            />
          </div>

          <div>
            <label className="block mb-2 text-sm tracking-widest text-lime-400 uppercase">
              Password
            </label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 bg-black border border-cyan-500 rounded-lg shadow-[0_0_10px_#00ffff40] focus:outline-none focus:border-lime-400"
            />
          </div>

          <button
            type="submit"
            className="w-full py-3 mt-4 bg-cyan-700 hover:bg-cyan-500 text-black font-bold rounded-xl shadow-[0_0_15px_#00ffff] transition-all duration-300"
          >
            Create Account
          </button>
        </form>
        <p className="mt-6 text-center text-sm text-cyan-400">
          Already have an account?{" "}
          <a href="/login" className="text-lime-400 hover:underline">
            Log in
          </a>
        </p>
      </div>
    </div>
  );
}

export default Signup;
