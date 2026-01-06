"use client";

import Image from "next/image";

type HeaderProps = {
  name: string;
  subheading: string;
};

const Info = ({ name, subheading }: HeaderProps) => {
  return (
    <div className="flex flex-col w-full items-center h-full gap-12 font-sans justify-center">
      <div className="flex gap-12">
        <Image
          className="border-black border-4 shadow-md shadow-black select-none"
          src="/image.png"
          alt="profile image"
          width={275}
          height={275}
          priority
        />

        <div className="flex flex-col justify-center text-start space-y-4 select-none">
          <div className="relative inline-block">
            <div className="absolute top-2 left-2 w-full h-full bg-black"></div>

            <p className="relative text-7xl font-bold min-w-[12ch] border-2 px-4 py-3 bg-white duration-300 shadow-lg">
              {name}
            </p>
          </div>

          <div className="relative inline-block">
            <div className="absolute inset-0 transform translate-x-1 translate-y-1 w-[300px] bg-black"></div>
            <p className="relative z-10 text-3xl  text-gray-400 border-2 border-black bg-white px-4 py-3 shadow-lg w-max">
              {"// " + subheading}
            </p>
          </div>

        </div>
      </div>

      <p className="text-center w-1/2 text-xl">
        Lorem ipsum dolor sit, amet consectetur adipisicing elit. Molestiae
        consequuntur dicta corporis tempora similique quod esse eligendi cumque
        cupiditate possimus. In itaque incidunt nostrum aliquid quae maxime
        placeat maiores, natus distinctio quis voluptatum voluptatem dolor vel
        omnis odio sequi saepe.
      </p>
    </div>
  );
};

export default Info;
