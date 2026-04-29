import React from "react"

function Tab({ tabData, field, setField }) {
  return (
    <div className="flex bg-gray-800 p-1 rounded-lg gap-1 w-fit">
      {tabData.map((tab) => (
        <button
          key={tab.id}
          onClick={() => setField(tab.type)}   // ✅ IMPORTANT
          className={`px-4 py-2 rounded-md text-sm font-medium transition-all
            ${
              field === tab.type
                ? "bg-yellow-400 text-black"
                : "bg-transparent text-gray-300"
            }`}
        >
          {tab.tabName}
        </button>
      ))}
    </div>
  )
}

export default Tab