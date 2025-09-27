import React, { useState } from "react";
import { HiOutlineMail } from "react-icons/hi";

const Newsletter = () => {
  const [result, setResult] = useState("");

  const onSubmit = async (event) => {
    event.preventDefault();
    setResult("Sending....");
    const formData = new FormData(event.target);

    formData.append("access_key", "ecc63bc2-b725-4491-8ed0-197d40286d31");

    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData,
    });

    const data = await response.json();

    if (data.success) {
      setResult("Email Submitted Successfully");
      event.target.reset();

      setTimeout(() => {
        setResult("");
      }, 3000);
    } else {
      console.log("Error", data);
      setResult(data.message);

      setTimeout(() => {
        setResult("");
      }, 3000);
    }
  };

  return (
    <div id="get-started" className="get-started px-20 py-10 space-y-10 flex flex-col items-center justify-center">
      <div className=" text-center w-2/3 space-y-3">
        <h1 className=" text-[4vw] text-white">
          Join <span className=" text-custom-bg">Wave Control </span>today and
          control your computer!
        </h1>
        <p className=" tracking-wide">
          Be part of our community to stay up-to-date with the latest news,
          updates, and tips on how to control your computer. Subscribe our
          newsletter to receive exclusive content, promotions, and more.
        </p>
      </div>

      <form onSubmit={onSubmit}>
        <div className=" space-x-5 flex">
          <div className=" flex items-center justify-center rounded-full bg-transparent border-[1px] border-slate-400 px-3 py-1 gap-3 text-slate-400">
            <HiOutlineMail />
            <input
              className=" outline-none   bg-transparent"
              type="email"
              name="email"
              placeholder="Enter your email"
              required
            />
          </div>

          <button
            className=" bg-custom-bg py-1 px-3 hover:scale-110 text-gray-800 rounded-full"
            type="submit"
          >
            Submit
          </button>
        </div>
      </form>
      <span>{result}</span>
    </div>
  );
};

export default Newsletter;
