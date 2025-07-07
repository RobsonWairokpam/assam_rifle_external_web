import { useDispatch, useSelector } from "react-redux";
import { toggleDarkMode } from "../redux/slicer/themeSlicer";
// import { toggleDarkMode } from "../store/themeSlice";

const DarkModeToggle = () => {
  const dispatch = useDispatch();
  const darkMode = useSelector((state) => state.theme.darkMode);

  return (
    <button
      onClick={() => dispatch(toggleDarkMode())}
      className="p-1 rounded bg-transparent"
    >
      {darkMode ? "🌙" : "☀️"}
    </button>
  );
};

export default DarkModeToggle;
