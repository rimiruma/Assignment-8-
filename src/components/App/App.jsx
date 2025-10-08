import { FaDownload, FaStar } from "react-icons/fa";
import { Link } from "react-router";

const App = ({ singleApp }) => {
  const { id, title, downloads, ratingAvg, image } = singleApp;

  return (
    <Link to={`/appDetails/${id}`}>
      <div className="card bg-base-100 shadow-md hover:shadow-xl hover:scale-105 transition-transform cursor-pointer">
        <figure className="p-4">
          <img
            src={image}
            alt={title}
            className="rounded-xl w-full h-48 object-cover"
          />
        </figure>
        <div className="card-body">
          <h2 className="card-title text-lg">{title}</h2>
          <div className="flex justify-between items-center mt-3 text-sm text-gray-600">
            <p className="flex items-center gap-1">
              <FaDownload className="text-green-500" /> {downloads}
            </p>
            <p className="flex items-center gap-1">
              <FaStar className="text-orange-400" /> {ratingAvg}
            </p>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default App;
