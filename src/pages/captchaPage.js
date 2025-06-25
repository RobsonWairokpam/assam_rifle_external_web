import React, { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";

const CaptchaPage = () => {
  const [captchaText, setCaptchaText] = useState("");
  const [userInput, setUserInput] = useState("");
  const [error, setError] = useState("");
  const canvasRef = useRef(null);
  const navigate = useNavigate();

  const generateCaptcha = () => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    const chars = "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghjkmnpqrstuvwxyz23456789";
    let captcha = "";
    for (let i = 0; i < 6; i++) {
      captcha += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    setCaptchaText(captcha);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = "#f8f8f8";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    for (let i = 0; i < 100; i++) {
      ctx.fillStyle = `rgb(${Math.floor(Math.random() * 200)}, ${Math.floor(
        Math.random() * 200
      )}, ${Math.floor(Math.random() * 200)})`;
      ctx.fillRect(
        Math.random() * canvas.width,
        Math.random() * canvas.height,
        2,
        2
      );
    }

    for (let i = 0; i < 4; i++) {
      ctx.beginPath();
      ctx.moveTo(Math.random() * canvas.width, Math.random() * canvas.height);
      ctx.lineTo(Math.random() * canvas.width, Math.random() * canvas.height);
      ctx.strokeStyle = `rgb(${Math.floor(Math.random() * 200)}, ${Math.floor(
        Math.random() * 200
      )}, ${Math.floor(Math.random() * 200)})`;
      ctx.stroke();
    }

    const charWidth = canvas.width / captcha.length;
    for (let i = 0; i < captcha.length; i++) {
      ctx.save();
      ctx.font = `${Math.floor(Math.random() * 4) + 20}px Arial`;
      ctx.translate(
        i * charWidth + charWidth / 2,
        canvas.height / 2 + Math.random() * 8 - 4
      );
      ctx.rotate(Math.random() * 0.4 - 0.2);
      ctx.fillStyle = `rgb(${Math.floor(Math.random() * 100)}, ${Math.floor(
        Math.random() * 100
      )}, ${Math.floor(Math.random() * 100)})`;
      ctx.fillText(captcha[i], 0, 0);
      ctx.restore();
    }
  };

  useEffect(() => {
    const isVerified = localStorage.getItem("captchaVerified");
    const expiryTime = localStorage.getItem("captchaExpiry");
    if (isVerified === "true" && expiryTime) {
      const now = new Date().getTime();
      if (now < parseInt(expiryTime)) {
        navigate("/");
        return;
      }
    }
    generateCaptcha();
  }, [navigate]);

  const handleInputChange = (e) => {
    setUserInput(e.target.value);
    setError("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (userInput.trim() === captchaText) {
      localStorage.setItem("captchaVerified", "true");
      const expiryTime = new Date().getTime() + 60 * 60 * 1000;
      localStorage.setItem("captchaExpiry", expiryTime.toString());
      navigate("/");
    } else {
      setError("Incorrect captcha. Please try again.");
      setUserInput("");
      generateCaptcha();
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-200 p-5">
      <div className="w-full max-w-md bg-white rounded shadow-md p-6 text-center">
        <div className="mb-4">
          <img
            src="/docs/compressedimages/184.png"
            alt="Assam Rifles Logo"
            className="mx-auto max-w-xs h-auto"
          />
        </div>
        <h2 className="text-2xl font-bold text-green-900">ASSAM RIFLES</h2>
        <div className="mt-4 mb-6 text-left text-gray-700">
          <p>
            Welcome to Assam Rifles website. Please write text as shown in
            following image to enter into the website.
          </p>
        </div>

        <div className="text-left">
          <label
            htmlFor="captcha-input"
            className="font-bold text-gray-800 block mb-2"
          >
            Captcha *
          </label>
          <div className="flex items-center mb-4">
            <canvas
              ref={canvasRef}
              width="200"
              height="50"
              className="border border-gray-300 rounded bg-gray-100"
            />
            <button
              type="button"
              className="ml-2 text-gray-700 hover:rotate-12 transition-transform"
              onClick={generateCaptcha}
              aria-label="Refresh Captcha"
            >
              <svg
                viewBox="0 0 24 24"
                width="20"
                height="20"
                stroke="currentColor"
                strokeWidth="2"
                fill="none"
              >
                <path d="M23 4v6h-6M1 20v-6h6M3.51 9a9 9 0 0114.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0020.49 15"></path>
              </svg>
            </button>
          </div>

          <form onSubmit={handleSubmit}>
            <input
              type="text"
              id="captcha-input"
              value={userInput}
              onChange={handleInputChange}
              placeholder="Enter the text shown above"
              className={`w-full p-2 border rounded text-base mb-3 ${
                error ? "border-red-500" : "border-gray-300"
              }`}
              autoComplete="off"
              required
            />
            {error && <div className="text-red-600 text-sm mb-3">{error}</div>}
            <button
              type="submit"
              className="w-full bg-red-700 hover:bg-red-800 text-white py-2 px-4 rounded font-bold"
            >
              ENTER WEBSITE
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default CaptchaPage;
