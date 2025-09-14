import React from "react";
import { Link } from "react-router-dom";

const Signup = () => {
  return (
    <div className="flex container h-screen items-center justify-center">
      <form className="flex border-0 shadow-md p-10 gap-5 rounded-2xl flex-col">
        <h1 className="text-3xl">Signup</h1>

        <label>Name</label>
        <input
          required
          className="w-full border p-2 rounded-2xl"
          type="text"
          placeholder="Enter Name"
          name="name"
        />

        <label>Email</label>
        <input
          required
          className="w-full border p-2 rounded-2xl"
          type="email"
          placeholder="Enter Email"
          name="email"
        />

        <label>Password</label>
        <input
          required
          className="w-full border p-2 rounded-2xl"
          type="password"
          placeholder="Enter Password"
          name="password"
        />

        <div className="flex items-center gap-10">
          <button className="btn btn-info">Signup</button>
          <p>
            Already registered?{" "}
            <Link to="/login" className="underline text-blue-600 text-sm">
              Login
            </Link>
          </p>
        </div>
        <Link to="/" className="btn btn-active btn-secondary">
            Home
        </Link>
      </form>
    </div>
  );
};

export default Signup;
