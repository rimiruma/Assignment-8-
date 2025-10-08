import { useEffect, useState } from "react";
import { FaDownload, FaStar } from "react-icons/fa";
import { Link } from "react-router"; // ✅ make sure to use react-router-dom
import { toast } from "react-toastify";

// A simple, beautiful loading spinner
const LoadingSpinner = () => {
  return (
    <div className="flex justify-center items-center min-h-[60vh]">
      <span className="loading loading-ring loading-lg text-primary"></span>
    </div>
  );
};

const AllAppPage = () => {
  const [apps, setApps] = useState([]);
  const [search, setSearch] = useState("");
  const [filtered, setFiltered] = useState([]);
  const [loading, setLoading] = useState(true); // ✅ Track loading state

  // 🟦 Fetch all apps on mount
  useEffect(() => {
    setLoading(true);
    fetch("/appsData.json")
      .then((res) => res.json())
      .then((data) => {
        setApps(data);
        setFiltered(data);
        setLoading(false);
      })
      .catch(() => {
        toast.error("Failed to load apps");
        setLoading(false);
      });
  }, []);

  // 🟨 Handle search filtering
  useEffect(() => {
    if (!apps.length) return;
    setLoading(true);

    const timeout = setTimeout(() => {
      const results = apps.filter((app) =>
        app.title.toLowerCase().includes(search.toLowerCase())
      );
      setFiltered(results);
      setLoading(false);

      if (search && results.length === 0) {
        toast.error("No App Found");
      }
    }, 400); // slight delay to make loading feel natural

    return () => clearTimeout(timeout);
  }, [search, apps]);

  // 🌀 Show spinner while loading
  if (loading) {
    return <LoadingSpinner />;
  }

  // 🟩 Render app cards
  return (
    <div className="px-6 py-10">
      <div className="flex flex-col md:flex-row justify-between items-center mb-6">
        <h1 className="text-2xl font-semibold text-gray-800">
          Total Apps: {filtered.length}
        </h1>

        <input
          type="text"
          placeholder="Search app..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="input input-bordered w-full md:w-1/3 mt-3 md:mt-0"
        />
      </div>

      {filtered.length === 0 ? (
        <p className="text-center text-gray-500">No apps found.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filtered.map((singleApp) => (
            <Link key={singleApp.id} to={`/appDetails/${singleApp.id}`}>
              <div className="card bg-base-100 shadow-md hover:shadow-xl transition-all cursor-pointer">
                <figure className="p-4">
                  <img
                    src={singleApp.image}
                    alt={singleApp.title}
                    className="rounded-xl w-full h-48 object-cover"
                  />
                </figure>
                <div className="card-body">
                  <h2 className="card-title text-lg">{singleApp.title}</h2>
                  <div className="flex justify-between text-sm text-gray-600 mt-2">
                    <p className="flex items-center gap-1">
                      <FaDownload className="text-green-500" />{" "}
                      {singleApp.downloads}
                    </p>
                    <p className="flex items-center gap-1">
                      <FaStar className="text-orange-400" /> {singleApp.ratingAvg}
                    </p>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
};

export default AllAppPage;
