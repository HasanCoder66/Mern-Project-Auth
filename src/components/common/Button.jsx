const Button = ({ text, onClick, type="submit", loading }) => {
  return (
    <button
      type={type}
      onClick={onClick}
      className={`w-full  text-white py-2 rounded-lg hover:bg-blue-700 transition ${loading ? "bg-gray-500" : "bg-blue-600"}`}
    >
      {/* {loading ? <span>spinner</span> : ""} */}
      {text}
    </button>
  );
};

export default Button;