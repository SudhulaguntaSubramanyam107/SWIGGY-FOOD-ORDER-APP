import { useContext } from "react";
import UserContext from "../utils/UserContext";

const About = () => {
  const { user } = useContext(UserContext);

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold text-center text-purple-900 mb-4">
        About Us
      </h1>

      <p className="text-gray-700 text-center mb-6">
        This is a Swiggy-like food ordering application built using React,Redux
        Tailwind CSS, and modern frontend best practices.
      </p>

      <div className="bg-pink-50 p-5 rounded-xl shadow-md">
        <h2 className="text-xl font-semibold mb-2">Project Features</h2>
        <ul className="list-disc list-inside text-gray-800 space-y-1">
          <li>Live restaurant listing</li>
          <li>Search and filter functionality</li>
          <li>Dynamic routing</li>
          <li>Context API for state management</li>
          <li>Reusable components</li>
        </ul>
      </div>

      <div className="mt-6 bg-purple-50 p-5 rounded-xl shadow-md">
        <h2 className="text-xl font-semibold mb-2">Developer Info</h2>
        <p className="text-gray-800">
          Name: <span className="font-semibold">{user?.names || "Guest"}</span>
        </p>
        <p className="text-gray-800">
          Role: <span className="font-semibold">Frontend Developer</span>
        </p>
        <p className="text-gray-800">
          Tech Stack: <span className="font-semibold">React,Redux, Tailwind, JS</span>
        </p>
      </div>
    </div>
  );
};

export default About;