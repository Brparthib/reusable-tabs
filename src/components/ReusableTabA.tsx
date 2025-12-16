import { useEffect, useRef, useState } from "react";
import { tabs } from "../constant/constant";
import { FaAngleLeft, FaAngleRight } from "react-icons/fa";

export default function ReusableTabA() {
  const tabRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState<boolean>(false);
  const [canScrollRight, setCanScrollRight] = useState<boolean>(false);
  const [isActive, setIsActive] = useState<string>("");

  const scrollLeft = () => {
    tabRef.current?.scrollBy({
      left: -200,
      behavior: "smooth",
    });
  };

  const scrollRight = () => {
    tabRef.current?.scrollBy({
      left: 200,
      behavior: "smooth",
    });
  };

  const scrollHandler = () => {
    const element = tabRef.current;
    if (!element) {
      return;
    }

    setCanScrollLeft(element.scrollLeft > 0);
    setCanScrollRight(
      element.scrollLeft + element.clientWidth < element.scrollWidth
    );

    element?.scrollIntoView({
      behavior: "smooth",
      inline: "center",
      block: "nearest",
    });
  };

  useEffect(() => {
    scrollHandler();
  }, []);

  return (
    <div className="w-full max-w-full mx-auto mt-10 p-4 flex items-center gap-4 bg-white shadow rounded">
      <div>
        <button
          onClick={scrollLeft}
          disabled={!canScrollLeft}
          className={`${
            !canScrollLeft && "hidden"
          } cursor-pointer text-white p-1 bg-linear-to-r from-zinc-400 via-zinc-500 to-zinc-600 hover:bg-linear-to-br focus:ring-2 focus:ring-zinc-300 dark:focus:ring-zinc-800 font-medium rounded-full`}
        >
          <FaAngleLeft />
        </button>
      </div>
      <div
        ref={tabRef}
        onScroll={scrollHandler}
        className="flex grow items-center justify-between rounded bg-zinc-50 overflow-hidden"
      >
        {tabs.map((tab) => (
          <span
            onClick={() => setIsActive(tab)}
            className={`whitespace-nowrap cursor-pointer grow inline text-lg font-medium border-b-2 text-center px-4 py-2 ${
            isActive === tab
              ? "border-blue-500 text-blue-500 duration-300"
              : "border-zinc-200 text-zinc-500"
          }`}
          >
            {tab}
          </span>
        ))}
      </div>
      <div>
        <button
          onClick={scrollRight}
          disabled={!canScrollRight}
          className={`${
            !canScrollRight && "hidden"
          } cursor-pointer text-white p-1 bg-linear-to-r from-zinc-400 via-zinc-500 to-zinc-600 hover:bg-linear-to-br focus:ring-2 focus:ring-zinc-300 dark:focus:ring-zinc-800 font-medium rounded-full`}
        >
          <FaAngleRight />
        </button>
      </div>

      <div>
        <button className="text-white py-1 px-3 cursor-pointer bg-linear-to-r from-blue-400 via-blue-500 to-blue-600 hover:bg-linear-to-br focus:ring-2 focus:ring-blue-300 dark:focus:ring-blue-800 font-medium rounded-md">
          Close
        </button>
      </div>
    </div>
  );
}
