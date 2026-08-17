import { Link, useNavigate } from "react-router-dom";
import React from "react";

const HomePage = () => {
  const navigate = useNavigate();

  React.useEffect(() => {
    if (typeof window !== "undefined" && window.innerWidth < 768) {
      navigate("/mobile", { replace: true });
    }
  }, [navigate]);
  return (
    <div className="min-h-screen flex items-center justify-center bg-background">
      <div className="text-center max-w-2xl p-8">
        <h1 className="text-4xl font-bold mb-4">Sigma Chi - SUU</h1>
        <p className="text-xl text-muted-foreground mb-6">Welcome to our brotherhood recruitment portal</p>

        <div className="mt-8 mb-8">
          <Link
            to="/mobile"
            className="bg-black text-white px-6 py-3 rounded-lg text-lg hover:bg-gray-800 transition-colors"
          >
            📱 View Mobile Version
          </Link>
        </div>

        <p className="text-sm text-muted-foreground">You're currently viewing the desktop version.</p>
      </div>
    </div>
  );
};

export default HomePage;


