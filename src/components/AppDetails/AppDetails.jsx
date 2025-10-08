import { useParams, useLoaderData } from "react-router"; // ✅ use react-router-dom
import { FaDownload, FaStar } from "react-icons/fa";
import { useState, useEffect } from "react";

// 🔹 Simple reusable loading spinner
const LoadingSpinner = () => {
  return (
    <div className="flex justify-center items-center min-h-[60vh]">
      <span className="loading loading-ring loading-lg text-primary"></span>
    </div>
  );
};

const AppDetails = () => {
  const { id } = useParams();
  const apps = useLoaderData();
  const [loading, setLoading] = useState(true);
  const [app, setApp] = useState(null);

  // 🟦 Simulate loading for smoother UX
  useEffect(() => {
    if (apps && apps.length > 0) {
      setTimeout(() => {
        const foundApp = apps.find((a) => a.id === parseInt(id));
        setApp(foundApp);
        setLoading(false);
      }, 500); // ⏳ slight delay for realistic loading effect
    }
  }, [apps, id]);

  // 🌀 Show spinner while loading
  if (loading) {
    return <LoadingSpinner />;
  }

  // ❌ If no app found
  if (!app) {
    return <p className="text-center text-red-500 mt-10">App not found.</p>;
  }

  const { title, image, downloads, ratingAvg, description, companyName } = app;

  // ✅ Render details
  return (
    <div className="max-w-2xl mx-auto py-10 px-6">
      <div className="card bg-base-100 shadow-xl hover:shadow-2xl transition-all">
        <figure>
          <img
            src={image}
            alt={title}
            className="w-full h-64 object-cover rounded-t-2xl"
          />
        </figure>
        <div className="card-body">
          <h2 className="card-title text-2xl font-bold text-gray-800">
            {title}
          </h2>
          <p className="text-gray-600 leading-relaxed">{description}</p>
          <p className="text-gray-500 italic mt-2">
            Developed by <span className="font-medium">{companyName}</span>
          </p>

          <div className="flex justify-between items-center mt-5 text-gray-700">
            <p className="flex items-center gap-1">
              <FaDownload className="text-green-500" /> {downloads}
            </p>
            <p className="flex items-center gap-1">
              <FaStar className="text-orange-400" /> {ratingAvg}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AppDetails;
