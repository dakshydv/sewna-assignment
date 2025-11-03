export const KeyPoints = ({title, desc}: {title: string, desc: string}) => {
  return (
    <div className="flex items-start space-x-4">
      <div className="shrink-0 w-10 h-10 bg-[#00b67f] bg-opacity-10 rounded-full flex items-center justify-center mt-1">
        <svg
          className="w-5 h-5 text-white"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M5 13l4 4L19 7"
          />
        </svg>
      </div>
      <div>
        <h4 className="text-lg font-light text-black mb-1">
          {title}
        </h4>
        <p className="text-sm text-gray-600 font-light">
          {desc}
        </p>
      </div>
    </div>
  );
};
