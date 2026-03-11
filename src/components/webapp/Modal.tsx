import React from "react";

export default function Modal({
  title,
  content,
  show,
  closeAction,
}: {
  title: string;
  content: string;
  show: boolean;
  closeAction: () => void;
}) {
  console.log(show);
  return (
    <div>
      {show && (
        <div className="fixed inset-0 z-40 flex h-screen w-screen items-center justify-center bg-black bg-opacity-80 backdrop-blur-xl">
          <div className="z-50 rounded-xl bg-base-200 bg-opacity-100 p-4">
            <h2 className="text-2xl font-bold text-primary">{title}</h2>
            <p className="text-base-color">{content}</p>
            <button
              onClick={closeAction}
              className="mt-4 rounded-lg bg-primary p-2 text-white"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
