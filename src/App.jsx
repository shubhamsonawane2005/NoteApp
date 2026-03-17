import { useState } from "react";

const App = () => {

  const [Title, setTitle] = useState("");
  const [Notes, setNotes] = useState("");
  const [Tasks, setTasks] = useState([]);

  function submitForms() {
    console.log("Task Added: ", { Heading: Title, Least: Notes });

    let newTask = [...Tasks];
    newTask.push({ Heading: Title, Least: Notes });
    setTasks(newTask);

    console.log(Tasks);

    setTitle("")
    setNotes("")
  }

  return (
    <>
      {/* 1024(lg / max-lg) thi small screen mate => flex nahi lagu pade */}
      {/* 1024(lg) thi big screen mate => flex lagu padese */}

      <section className="lg:flex min-h-screen bg-gray-100">
        {/* form for add new task */}
        {/* Submit Form UI */}
        <div className="lg:w-1/2 w-full flex items-center justify-center p-4">
          <div className="bg-black/70 max-w-sm w-full p-2 rounded-3xl">
            <form className="bg-black text-white w-full max-w-md rounded-2xl p-8 shadow-xl space-y-5"
              onSubmit={(e) => {
                e.preventDefault();
                submitForms();
              }}>

              <h1 className="text-2xl font-bold text-center mb-4">
                Add Your Task
              </h1>

              <input
                type="text"
                placeholder="Heading"
                className="w-full px-4 py-2 rounded-lg bg-gray-800 border border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-400"
                value={Title}
                onChange={(e) => {
                  setTitle(e.target.value);
                }}
              />

              <textarea
                placeholder="Notes..."
                rows={8}
                className="w-full px-4 py-2 rounded-lg bg-gray-800 border border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-400"
                value={Notes}
                onChange={(e) => {
                  setNotes(e.target.value);
                }}
              ></textarea>

              <input
                type="submit"
                value="Add Task"
                className="w-full bg-blue-500 py-2 rounded-lg cursor-pointer active:scale-95 hover:bg-blue-600 transition"
              />

            </form>
          </div>
        </div>

        {/* div for show all tasks */}
        <div className="lg:w-1/2 h-screen lg:border-l-4 max-lg:border-t-4 border-dashed bg-gray-200 
                grid grid-cols-1 sm:grid-cols-2 content-start p-6 gap-6 overflow-auto">

          {Tasks.map((task, id) => {
            return (
              <div className="w-full bg-white rounded-4xl shadow-xl flex flex-col items-center 
                      justify-end p-3 relative h-80" key={id}>

                {/* Decorative Image */}
                <img src="./image1.png" className="w-16 h-12 absolute z-10 -top-2" alt="" />

                <div className="w-full h-56 bg-orange-200 rounded-4xl p-5 overflow-hidden">
                  <h1 className="text-2xl font-black text-orange-500">{id + 1}</h1>
                  <h1 className="text-xl font-bold text-center mb-2 truncate">{task.Heading}</h1>
                  <p className="text-gray-600 font-medium text-sm line-clamp-4">{task.Least}</p>
                </div>
              </div>
            )
          })}
        </div>

      </section>
    </>
  );
};

export default App;
