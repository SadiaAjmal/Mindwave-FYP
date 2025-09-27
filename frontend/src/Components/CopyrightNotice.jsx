import React from "react";

const CopyrightNotice = () => {
  const currentYear = new Date().getFullYear();

  return (
    <div className="  px-20 py-5 space-y-10 text-slate-400 tracking-wider">
      <div className=" bg-slate-500 h-[1px]"></div>
      <div className="flex justify-between items-center ">
        <div>
          <p className="">&copy; {currentYear} Mindwave. All rights are reserved. </p>
        </div>
        <div className=" flex items-center justify-between gap-10">
          <p>Privacy Policy</p>
          <p>Terms & Conditions</p>
        </div>
      </div>
    </div>
  );
};

export default CopyrightNotice;
