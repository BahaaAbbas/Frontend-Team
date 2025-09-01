import { BsPerson, BsCheck } from "react-icons/bs";
import "./App.css";

function App() {
  return (
    <div className="flex items-center justify-center min-h-screen w-screen bg-gradient-to-b from-gray-100 to-gray-200">
      <div className="w-[500px] bg-white shadow-xl rounded-lg p-6">
        <h2 className="text-lg font-semibold mb-4 text-gray-800">
          Add members to Front-end development team
        </h2>

        <input
          type="text"
          placeholder="Find members"
          className="w-full mb-4 p-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
        />

        <Display />

        <div className="flex justify-end gap-2 mt-6">
          <button className="px-4 py-2 rounded-md border text-gray-600  bg-gray-200">
            Cancel
          </button>
          <button className="px-6 py-2 rounded-md text-white bg-gradient-to-r from-blue-500 to-indigo-600 shadow-lg hover:from-blue-600 hover:to-indigo-700 transition">
            Save
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;

function Display() {
  const team = [
    { name: "Bahaa Abbas", selected: true },
    { name: "Sun Jun", selected: false },
    { name: "Layla Hassan", selected: false },
    { name: "Omar Al-Farouq", selected: true },
    { name: "Sara Mahmoud", selected: false },
    { name: "Yousef Khalid", selected: true },
    { name: "Nadia Saleh", selected: true },
  ];

  return (
    <div className="space-y-2">
      {team.map((member, index) => (
        <div
          key={index}
          className="flex items-center justify-between p-2 border border-gray-300 rounded-md hover:bg-gray-50 transition"
        >
          <div className="flex items-center gap-2">
            <span className="w-6 h-6 flex items-center justify-center bg-blue-100 rounded-full">
              <BsPerson className="text-blue-600" />
            </span>
            <span className="text-gray-800">{member.name}</span>
          </div>
          <div
            className={`w-6 h-6 rounded-full border flex items-center justify-center ${
              member.selected
                ? "bg-green-200 border-green-500"
                : "border-gray-400"
            }`}
          >
            {member.selected && <BsCheck className="text-green-600" />}
          </div>
        </div>
      ))}
    </div>
  );
}
