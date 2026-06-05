import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { loginUser } from "../api/authApi";
import { useAuth } from "../context/AuthContext";

const Login = () => {
  const navigate = useNavigate();

  const { login } = useAuth();

  const [email, setEmail] =
    useState("");

  const [password, setPassword] =
    useState("");

  const submitHandler = async (
    e
  ) => {
    e.preventDefault();

    try {
      const { data } =
        await loginUser({
          email,
          password,
        });

      login(data);

      navigate("/");
    } catch (error) {
      alert(
        error.response?.data
          ?.message ||
          "Login failed"
      );
    }
  };

  return (
    <div className="max-w-md mx-auto py-10">
      <form
        onSubmit={submitHandler}
      >
        <input
          className="border p-2 w-full mb-3"
          placeholder="Email"
          value={email}
          onChange={(e) =>
            setEmail(
              e.target.value
            )
          }
        />

        <input
          type="password"
          className="border p-2 w-full mb-3"
          placeholder="Password"
          value={password}
          onChange={(e) =>
            setPassword(
              e.target.value
            )
          }
        />

        <button className="bg-blue-600 text-white px-5 py-2 rounded">
          Login
        </button>
      </form>
    </div>
  );
};

export default Login;