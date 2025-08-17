import React, { useState } from "react";
import axios from "axios";
export default function Loginbox() {
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ username: "", password: "" });

   const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  };
  const handleSubmitting = async (e) => {
     e.preventDefault(); 
    setLoading(true);
    try {
      const res = await axios.post(
        "test/login",
        { username: form.username, password: form.password },
        {
          headers: {
            "Content-Type": "application/json",
          },
          //   timeout: 15000,
        }
      );
      console.log("login success:", res.data);
    } catch (error) {
      console.log("error is : ", error);
    } finally {
      setLoading(false);
    }
  };
  return (
    <>
      <form onSubmit={handleSubmitting}>
        <div className="box">
          <div className="loginForm rounded">
            <div className="usenameDiv">
              <div className="input-group mb-3">
                <div className="input-group-prepend">
                  <span
                    className="input-group-text"
                    id="inputGroup-sizing-default"
                  >
                    username
                  </span>
                </div>
                <input
                  type="text"
                  name="username"
                  className="form-control"
                  aria-label="Default"
                  aria-describedby="inputGroup-sizing-default"
                  value={form.username}
                  onChange={handleChange}
                />
              </div>
            </div>
            <div className="passwordDiv">
              <div className="input-group mb-3">
                <div className="input-group-prepend">
                  <span
                    className="input-group-text"
                    id="inputGroup-sizing-default"
                  >
                    password
                  </span>
                </div>
                <input
                  type="password"
                  name="password"
                  className="form-control"
                  aria-label="Default"
                  aria-describedby="inputGroup-sizing-default"
                  value={form.password}
                  onChange={handleChange}
                />
              </div>
            </div>
            <button type="submit" className="btn btn-warning" disabled={loading}>
              {loading ? "sending..." : "send"}
            </button>
          </div>
        </div>
      </form>
    </>
  );
}
