import React from "react";
import { GrLogout } from "react-icons/gr";

function Logout() {
  return (
    <div className="w-[3%] bg-slate-950 text-white flex flex-col justify-end">
      <div className="p-3 align-bottom">
        <form action="">
          <div className="flex space-x-3">
            <button>
              <GrLogout className="text-4xl p-2 hover:bg-gray-600  duration-300" />
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default Logout;
