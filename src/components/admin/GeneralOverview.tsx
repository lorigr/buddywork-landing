import React from "react";

export default function GeneralOverview() {
  // Define the array of boxes with names and percentages
  const boxes = [
    { name: "Box 1", percentage: "25%" },
    { name: "Box 2", percentage: "35%" },
    { name: "Box 3", percentage: "45%" },
    { name: "Box 4", percentage: "55%" },
  ];

  return (
    <div className=" rounded-b-[40px] bg-base-200 p-4 py-8 shadow-xl">
      <div className="mx-auto grid max-w-4xl grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-4">
        {boxes.map((box, index) => (
          <div key={index} className="box rounded bg-gray-200 p-4 shadow-md">
            {/* Render the name and percentage */}
            <h3>{box.name}</h3>
            <p>{box.percentage}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
