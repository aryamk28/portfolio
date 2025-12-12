



import { FaCalendarAlt, FaGraduationCap } from "react-icons/fa";

const Qualification = () => {
  return (
    <section className="py-20" style={{ backgroundColor: "white", color: "black" }}>
      <div className="max-w-5xl mx-auto px-4">


        <h1 className="text-center text-4xl font-bold">Qualification</h1>
        <p className="text-center text-blue-600 mt-1">My personal journey</p>

        <div className="flex justify-center mt-10">
          <h2 className="text-xl font-semibold flex items-center gap-2 text-blue-600 border-b-2 border-blue-600 pb-1">
            <FaGraduationCap /> Education
          </h2>
        </div>


        <div className="relative mt-16">


          <div className="absolute left-1/2 top-0 h-full w-[2px] bg-blue-600 transform -translate-x-1/2"></div>


          <div className="flex justify-start w-full">
            <div className="w-1/2 pr-16 text-right">

              <h3 className="text-xl font-semibold">
                BCA - Bachelor Computer Applications
              </h3>
              <p className="text-gray-500">Kannur University</p>

              <p className="text-gray-600 flex justify-end items-center gap-2 mt-2">
                <FaCalendarAlt /> Jun 2022 – Mar 2025
              </p>
            </div>


            <div className="relative">
              <div className="w-5 h-5 bg-blue-600 rounded-full absolute top-0 left-[-10px]"></div>
            </div>

            <div className="w-1/2"></div>
          </div>

          <div className="flex justify-start w-full mt-20">
            <div className="w-1/2"></div>


            <div className="relative">
              <div className="w-5 h-5 bg-blue-600 rounded-full absolute top-1 right-[-10px]"></div>
            </div>

            <div className="w-1/2 pl-16 text-left">

              <h3 className="text-xl font-semibold">
                Java Full Stack Development Intern
              </h3>
              <p className="text-gray-500">B-Learn, Banglore</p>

              <p className="text-gray-600 flex items-center gap-2 mt-2">
                <FaCalendarAlt /> May 2025
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Qualification;
