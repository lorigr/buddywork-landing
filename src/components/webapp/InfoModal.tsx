import React from "react";
import { Zoom } from "react-awesome-reveal";

export default function InfoModal({
  helpTitle,
  helpMessage,
  onClose,
}: {
  helpTitle: string;
  helpMessage: string;
  onClose: () => void;
}) {
  return (
    <div
      className="fixed inset-0 z-50 m-0 flex h-screen w-screen items-center justify-center overflow-y-auto bg-black bg-opacity-50 backdrop-blur-3xl"
      onClick={onClose}
      role="button"
      tabIndex={0}
    >
      <Zoom triggerOnce damping={0.3}>
        <div
          className="mx-auto max-w-md overflow-hidden rounded-lg"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="p-6 text-center">
            <div className="mx-auto flex h-6 w-6 items-center justify-center rounded-full bg-primary">
              {/* Icon or image can go here */}
            </div>
            <h3 className="mt-4 text-4xl font-medium leading-6 text-base-content">
              {helpTitle}
            </h3>
            <div className="mt-2">
              <p className="my-5 text-xl text-base-content/[0.7]">
                {helpMessage}
              </p>
            </div>
            <div className="mt-4">
              <button
                onClick={onClose}
                className="inline-flex justify-center rounded-md border border-transparent bg-primary px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2"
              >
                Capito!
              </button>
            </div>
          </div>
        </div>
      </Zoom>
    </div>
  );
}
