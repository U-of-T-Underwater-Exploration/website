const Loader = ({ className, style }) => {
  return (
    <div
      style={style}
      className={`h-[40px] w-[70px] flex items-center justify-center ${className}`}
    >
      <div className="relative mx-auto my-5 w-2 h-10 rounded bg-gray-700 animate-[animloader_0.3s_linear_infinite_alternate_0.3s]">
        <div className="absolute top-1/2 left-[-20px] w-2 h-10 rounded bg-gray-600 transform -translate-y-1/2 animate-[animloader_0.3s_linear_infinite_alternate_0s]"></div>
        <div className="absolute top-1/2 left-[20px] w-2 h-10 rounded bg-gray-600 transform -translate-y-1/2 animate-[animloader_0.3s_linear_infinite_alternate_0.45s]"></div>
      </div>
    </div>
  );
};

export default Loader;
