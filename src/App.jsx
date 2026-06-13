import React, { useState } from 'react';

const App = () => {
  // Input Title Store Karega
  const [title, setTitle] = useState('');

  // Input Details Store Karega
  const [details, setDetails] = useState('');

  // Sare Notes Store Honge
  const [task, setTask] = useState([]);

  // Add Note
  function submitHandler(e) {
    e.preventDefault();

    // Agar input empty hai
    if (title === '' || details === '') {
      alert('Please fill all fields');
      return;
    }

    // Naya note array me add karna
    setTask([...task, { title, details }]);

    // Input empty karna
    setTitle('');
    setDetails('');
  }

  // Delete Note
  function deleteNote(index) {
    const copyTask = [...task];

    // Selected note delete
    copyTask.splice(index, 1);

    // State update
    setTask(copyTask);
  }

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col items-center p-4 md:p-8 gap-8">
      
      {/* Form */}
      <form
        onSubmit={submitHandler}
        className="w-full max-w-6xl bg-white rounded-3xl shadow-xl overflow-hidden flex flex-col lg:flex-row"
      >
        {/* Left Side */}
        <div className="w-full lg:w-1/2 p-6 md:p-10 flex flex-col gap-6">
          <h1 className="text-3xl md:text-4xl font-bold text-slate-800">
            Create Your Notes
          </h1>

          {/* Title Input */}
          <input
            className="w-full px-5 py-3 border-2 border-slate-200 rounded-xl outline-none focus:border-red-500"
            type="text"
            placeholder="Enter Note Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />

          {/* Details Input */}
          <textarea
            className="w-full h-40 px-5 py-3 border-2 border-slate-200 rounded-xl outline-none resize-none focus:border-red-500"
            placeholder="Write Note Details..."
            value={details}
            onChange={(e) => setDetails(e.target.value)}
          />

          {/* Add Button */}
          <button
            type="submit"
            className="bg-red-500 hover:bg-red-600 text-white py-3 rounded-xl font-semibold cursor-pointer"
          >
            Add Note
          </button>
        </div>

        {/* Right Side */}
        <div className="w-full lg:w-1/2 h-72 lg:h-auto overflow-hidden">
          <img
            className="w-full h-full object-cover"
            src="https://media.istockphoto.com/id/1769523390/photo/red-pencil-and-notepad-3d.jpg?s=612x612&w=0&k=20&c=Hh-T6sp83s5Dgg7VhS_hSIUD5KJaEQiv4s_M8O_idlM="
            alt="Notes"
          />
        </div>
      </form>

      {/* Notes Section */}
      <div className="w-full max-w-6xl">
        <h2 className="text-3xl font-bold mb-6">
          Your Notes
        </h2>

        {/* Agar koi note nahi hai */}
        {task.length === 0 ? (
          <div className="bg-white rounded-3xl shadow-lg p-10 text-center">
            <p className="text-xl text-gray-500">
              No Notes Added Yet 🚀
            </p>
          </div>
        ) : (
          // Notes Show Karna
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {task.map((item, index) => (
              <div
                key={index}
                className="bg-white p-6 rounded-3xl shadow-lg border border-gray-200"
              >
                {/* Title */}
                <h3 className="text-2xl font-bold text-red-500 mb-3">
                  {item.title}
                </h3>

                {/* Details */}
                <p className="text-gray-600 mb-5">
                  {item.details}
                </p>

                {/* Delete Button */}
                <button
                  onClick={() => deleteNote(index)}
                  className="w-full bg-red-500 hover:bg-red-600 text-white py-2 rounded-lg font-semibold cursor-pointer"
                >
                  Delete
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

    </div>
  );
};

export default App;