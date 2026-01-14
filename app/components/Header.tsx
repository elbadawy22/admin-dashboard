import Image from "next/image";
import uk from "@/public/images/uk.png";
import admin from "@/public/images/admin.jpg";
import { Bell } from "lucide-react";
const Header = () => {
  return (
    <header className="bg-[#1e1e1e] shadow-lg border-b border-[#1f1f1f] mx-4 sm:mx-6 lg:mx-8 mt-4 mb-2 rounded-lg ">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
        <h1 className="text-lg sm:text-xl  font-semibold text-gray-100">
          Dashboard
        </h1>
        <div className="flex items-center space-x-3 sm:space-x-6 ">
          <Image
            src={uk}
            alt="country flag"
            width={25}
            height={18}
            className="rounded-full shadow-md cursor-pointer "
          />
          <div className="relative">
            <Bell className="w-5 sm:w-6 h-5 sm:h-6 text-gray-300 cursor-pointer hover:text-white transition-colors duration-200" />
          </div>
          <div className="flex items-center space-x-3 sm:space-x-6 ">
            <Image
              src={admin}
              alt="admin"
              width={35}
              height={35}
              className="rounded-full border border-gray-700 "
            />
            <span className="hidden sm:block text-gray-100 font-medium">Mahmoud Elbadawy</span>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
