import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBars, faMoon, faSun } from "@fortawesome/free-solid-svg-icons";
import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { FilterSortingAction } from "../redux/filterSlice";

export default function MainHeader({ setSideBarOpen }) {
  const [input, setInput] = useState("");

  const [dark, setDark] = useState(localStorage.getItem("theme") === "dark");

  const dispatch = useDispatch();

  useEffect(() => {
    const timer = setTimeout(() => {
      dispatch(FilterSortingAction.setSearchValue(input));
    }, 400);

    return () => clearTimeout(timer);
  }, [input, dispatch]);

  useEffect(() => {
    if (dark) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [dark]);

  return (
    <header className="flex h-16 items-center justify-between border-b border-white bg-stone-700 px-3 text-white dark:bg-stone-900">
      <div className="flex items-center gap-3">
        <div
          onClick={() => setSideBarOpen((prev) => !prev)}
          className="flex h-full w-10 cursor-pointer items-center justify-center lg:hidden"
        >
          <FontAwesomeIcon icon={faBars} className="text-xl" />
        </div>

        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          type="text"
          className="xs:w-40 h-12 w-150 flex-1 rounded-lg bg-gray-200 px-3 text-black outline-none hover:bg-gray-300 sm:w-50 md:w-100 lg:w-200 dark:bg-gray-700 dark:text-white dark:hover:bg-gray-600"
          placeholder="Search your task..."
        />
      </div>

      <button onClick={() => setDark((prev) => !prev)} className="text-xl">
        <FontAwesomeIcon icon={dark ? faSun : faMoon} />
      </button>
    </header>
  );
}
