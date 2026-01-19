import React, { useContext, useEffect, useState } from "react";
import { AuthContext } from "../provider/AuthProvider";
import { useNavigate, useSearchParams } from "react-router";

const ForgotPassword = () => {
  const { resetPassword } = useContext(AuthContext);
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const prefilledEmail = searchParams.get("email") || "";
  const [email, setEmail] = useState(prefilledEmail);

  useEffect(() => {
    document.title = "GameHub - Forgot Password";
  }, []);

  const handleReset = (e) => {
    e.preventDefault();

    if (!email) {
      alert("Please enter your email address.");
      return;
    }

    resetPassword(email)
      .then(() => {
        alert("Password reset email sent! Please check your Gmail.");
        window.open("https://mail.google.com", "_blank"); 
        navigate("/login");
      })
      .catch((error) => {
        alert(`${error.code}: ${error.message}`);
      });
  };

  return (
    <div className="flex justify-center items-center min-h-[80vh]">
      <form
        onSubmit={handleReset}
        className="card bg-base-100 w-full max-w-sm shadow-2xl p-6"
      >
        <h2 className="text-2xl font-semibold text-center mb-6">
          Reset Your Password
        </h2>

        <label className="label">Email</label>
        <input
          type="email"
          name="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Enter your email"
          className="input input-bordered w-full mb-4"
          required
        />

        <button
          type="submit"
          className="btn btn-info text-white w-full mt-2"
        >
          Reset Password
        </button>
      </form>
    </div>
  );
};

export default ForgotPassword;
