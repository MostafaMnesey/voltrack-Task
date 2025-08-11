import Image from "next/image";
import styles from "./page.module.css";
import Link from "next/link.js";

export default function page() {
  return (
    <>
      <div className="bg-side hidden md:flex flex-col items-center justify-center">
        <div className="text-white text-2xl sm:text-3xl font-bold font-['Poppins'] text-center px-4">
          <h1>Welcome !</h1>
        </div>
        <div className="text-white flex justify-center items-center min-h-screen text-lg sm:text-xl font-normal font-['Poppins'] text-center px-4">
          <div className="space-x-5">
            <Link
              href={"/login"}
              className="border border-[3px] border-white px-8 py-4 rounded rounded-2xl hover:border-transparent transition-all hover:bg-white hover:text-[#4C4C4C]"
            >
              {" "}
              Login
            </Link>
            <Link
              href={"/register"}
              className=" border-[3px] border-white px-8 py-4  rounded-2xl hover:border-transparent transition-all hover:bg-white hover:text-[#4C4C4C]"
            >
              {" "}
              register
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
