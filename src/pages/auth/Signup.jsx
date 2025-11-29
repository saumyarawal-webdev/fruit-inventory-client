import { motion } from "framer-motion";
import { useState } from "react";
import axios from "axios";

const Signup = () => {
  const [form, setForm] = useState({
    shopName: "",
    email: "",
    password: "",
  });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await axios.post("/api/auth/signup", form);
      console.log("Signup success:", res.data);
    } catch (err) {
      console.log(err.response?.data?.message || "Signup failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-linear-to-br from-[#F0E491] via-[#BBC863] to-[#31694E] p-4">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="w-full max-w-md"
      >
        <div className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-3xl shadow-2xl p-8">
          <motion.h1
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-4xl font-bold text-white text-center mb-8"
          >
            Create Shop
          </motion.h1>

          <form onSubmit={handleSubmit} className="space-y-6">
            <input
              type="text"
              placeholder="Shop Name"
              value={form.shopName}
              onChange={(e) => setForm({ ...form, shopName: e.target.value })}
              className="w-full px-5 py-4 rounded-xl bg-white/20 border border-white/30 placeholder-white/70 text-white focus:outline-none focus:ring-4 focus:ring-[#BBC863]/50 transition"
              required
            />
            <input
              type="email"
              placeholder="Email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="w-full px-5 py-4 rounded-xl bg-white/20 border border-white/30 placeholder-white/70 text-white focus:outline-none focus:ring-4 focus:ring-[#BBC863]/50 transition"
              required
            />
            <input
              type="password"
              placeholder="Password"
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              className="w-full px-5 py-4 rounded-xl bg-white/20 border border-white/30 placeholder-white/70 text-white focus:outline-none focus:ring-4 focus:ring-[#BBC863]/50 transition"
              required
            />

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              type="submit"
              disabled={loading}
              className="w-full py-4 rounded-xl bg-[#658C58] hover:bg-[#31694E] text-white font-semibold text-lg shadow-lg transition duration-300 disabled:opacity-70"
            >
              {loading ? "Creating Shop..." : "Sign Up"}
            </motion.button>
          </form>
          <div className="mt-8 text-center">
  <p className="text-white/80">
    Already have an account?{" "}
    <a href="/login" className="font-semibold text-[#F0E491] hover:underline">
      Login here
    </a>
  </p>
</div>
        </div>
      </motion.div>
    </div>
  );
};

export default Signup;