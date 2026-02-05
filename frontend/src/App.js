import Register from "./pages/Register";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import { isLoggedIn, logout } from "./utils/auth";

function App() {
  const loggedIn = isLoggedIn();

  return (
    <div className="min-h-screen bg-gray-100">
      
      <div className="bg-white shadow-sm">
        <div className="max-w-5xl mx-auto px-4 py-4 flex justify-center items-center ">
         <h1 className="text-2xl font-bold text-center my-8">
      Backend Assignment
          </h1>


          {loggedIn && (
            <button
              onClick={logout}
              className="bg-red-500 text-white px-4 py-1 rounded"
            >
              Logout
            </button>
          )}
        </div>
      </div>

     
      <div className="max-w-5xl mx-auto p-6">
        {!loggedIn && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Register />
            <Login />
          </div>
        )}

        {loggedIn && <Dashboard />}
      </div>
    </div>
  );
}

export default App;
