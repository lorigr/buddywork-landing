// components/Navigation.tsx

import React from "react";
import { BiLeftArrow } from "react-icons/bi";

interface NavigationProps {
  activeComponent: string;
  setActiveComponent: (component: string) => void;
}

const Navigation: React.FC<NavigationProps> = ({
  activeComponent,
  setActiveComponent,
}) => {
  return (
    <div>
      <button
        className="border-1 base-content absolute left-4 top-4 flex -translate-x-2 items-center rounded-full border-2 p-2"
        onClick={() => (window.location.href = "/client")}
      >
        <BiLeftArrow className="text-base-color" />
        <span className="sr-only">Back</span>
      </button>
      <nav className="mx-auto flex max-w-7xl content-center items-center justify-center px-10 py-4">
        <div className="flex space-x-4">
          <button
            className={
              activeComponent === "quiz" ? "text-primary underline" : ""
            }
            onClick={() => setActiveComponent("quiz")}
          >
            Questionari
          </button>
          <button
            className={
              activeComponent === "users" ? "text-primary underline" : ""
            }
            onClick={() => setActiveComponent("users")}
          >
            Aziende
          </button>
          <button
            className={
              activeComponent === "export" ? "text-primary underline" : ""
            }
            onClick={() => setActiveComponent("export")}
          >
            Export Data
          </button>
          <button
            className={
              activeComponent === "constructs" ? "text-primary underline" : ""
            }
            onClick={() => setActiveComponent("constructs")}
          >
            Costrutti
          </button>
          <button
            className={
              activeComponent === "tutorials" ? "text-primary underline" : ""
            }
            onClick={() => setActiveComponent("tutorials")}
          >
            Tutorials
          </button>
        </div>
      </nav>
    </div>
  );
};

export default Navigation;
