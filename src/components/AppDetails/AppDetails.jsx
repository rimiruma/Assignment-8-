import { useParams, useLoaderData } from "react-router";
import { FaDownload, FaStar, FaReact } from "react-icons/fa";
import { useState, useEffect } from "react";
import { toast } from "react-toastify";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts";

// 🔹 Loading Spinner Component
const LoadingSpinner = () => (
  <div className="flex justify-center items-center min-h-[60vh]">
    <span className="loading loading-ring loading-lg text-primary"></span>
  </div>
);

const AppDetails = () => {
  const { id } = useParams();
  const apps = useLoaderData();
  const [loading, setLoading] = useState(true);
  const [app, setApp] = useState(null);
  const [isInstalled, setIsInstalled] = useState(false);

  // 🟦 Simulate Loading and Check Installed
  useEffect(() => {
    if (apps && apps.length > 0) {
      setTimeout(() => {
        const foundApp = apps.find((a) => a.id === parseInt(id));
        setApp(foundApp);

        const installedApps = JSON.parse(localStorage.getItem("installedApps")) || [];
        const alreadyInstalled = installedApps.some((a) => a.id === parseInt(id));
        setIsInstalled(alreadyInstalled);

        setLoading(false);
      }, 500);
    }
  }, [apps, id]);

  if (loading) return <LoadingSpinner />;
  if (!app) return <p className="text-center text-red-500 mt-10">App not found.</p>;

  const { title, image, downloads, ratingAvg, description, companyName, size, ratings } = app;

  // ✅ Use Ratings Data (from your JSON)
  const ratingsData = ratings || [
    { name: "1 star", count: 510 },
    { name: "2 star", count: 800 },
    { name: "3 star", count: 2300 },
    { name: "4 star", count: 7400 },
    { name: "5 star", count: 17690 },
  ];

  // ✅ Install Function
  const handleInstall = () => {
    const installedApps = JSON.parse(localStorage.getItem("installedApps")) || [];
    const alreadyInstalled = installedApps.some((a) => a.id === app.id);

    if (!alreadyInstalled) {
      installedApps.push(app);
      localStorage.setItem("installedApps", JSON.stringify(installedApps));
      toast.success(`${title} installed successfully!`);
      setIsInstalled(true);
    } else {
      toast.info("App is already installed.");
    }
  };

  // ✅ Uninstall Function
  const handleUninstall = () => {
    const installedApps = JSON.parse(localStorage.getItem("installedApps")) || [];
    const updated = installedApps.filter((a) => a.id !== app.id);
    localStorage.setItem("installedApps", JSON.stringify(updated));
    toast.warn(`${title} uninstalled.`);
    setIsInstalled(false);
  };

  return (
    <div className="max-w-6xl mx-auto py-10 px-6">
      {/* 🔹 Top Section (Image Left / Info Right) */}
      <div className="grid md:grid-cols-2 gap-10 items-center mb-10">
        {/* Left Image */}
        <div>
          <img
            src={image}
            alt={title}
            className="w-full h-72 object-cover rounded-2xl shadow-md"
          />
        </div>

        {/* Right Info */}
        <div>
          <h1 className="text-3xl font-bold text-gray-800 mb-3">{title}</h1>
          <p className="text-gray-600 mb-2 italic">
            Developed by <span className="font-medium">{companyName}</span>
          </p>

          <div className="flex flex-wrap gap-5 text-gray-700 mt-3">
            <p className="flex items-center gap-1">
              <FaDownload className="text-green-500" />{" "}
              {downloads.toLocaleString()} Downloads
            </p>
            <p className="flex items-center gap-1">
              <FaStar className="text-orange-400" /> {ratingAvg} Rating
            </p>
            <p>{size} MB</p>
          </div>

          {/* 🔘 Install Button */}
          <div className="mt-6">
            {isInstalled ? (
              <button
                onClick={handleUninstall}
                className="btn bg-red-700 px-6 text-white w-full md:w-auto"
              >
                Uninstall
              </button>
            ) : (
              <button
                onClick={handleInstall}
                className="btn btn-primary flex items-center justify-center gap-2 w-full md:w-auto"
              >
                <FaReact className="text-cyan-400 text-xl animate-spin-slow" />
                Install Now (291 MB)
              </button>
            )}
          </div>
        </div>
      </div>

      {/* 📊 Ratings Chart */}
      <div className="bg-base-200 p-6 rounded-2xl shadow-sm mb-10">
        <h3 className="text-xl font-semibold mb-4">Ratings</h3>
        <ResponsiveContainer width="100%" height={250}>
          <BarChart
            data={ratingsData}
            layout="vertical"
            margin={{ left: 30, right: 20 }}
          >
            <XAxis type="number" hide />
            <YAxis
              dataKey="name"
              type="category"
              width={80}
              tick={{ fill: "#555", fontSize: 12 }}
            />
            <Tooltip formatter={(value) => `${value} Reviews`} />
            <Bar dataKey="count" radius={[0, 8, 8, 0]}>
              {ratingsData.map((_, index) => (
                <Cell key={index} fill="#fb923c" />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* 🧾 Description Section */}
      <div>
        <h3 className="text-2xl font-bold mb-4">Description</h3>
        <p className="text-gray-700 leading-relaxed mb-4">
          This app takes the proven Pomodoro technique and makes it even more practical for
          modern lifestyles. Instead of just setting a timer, it builds a complete environment
          for deep work, minimizing distractions and maximizing focus.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          Users can create custom work and break intervals, track focus sessions, and review
          detailed statistics about their performance over time. The calm, minimal design
          keeps your attention on tasks that matter.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          The app also includes motivational streak tracking, background soundscapes, and
          a personalized dashboard that adapts to your workflow. Notifications gently guide
          you when to pause and when to resume, maintaining a healthy rhythm between work
          and rest.
        </p>
        <p className="text-gray-700 leading-relaxed">
          Whether you're a student, developer, or professional, this app becomes your focus
          companion—helping you build discipline and flow every day.
        </p>
      </div>
    </div>
  );
};

export default AppDetails;
