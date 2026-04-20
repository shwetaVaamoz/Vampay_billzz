import React from "react";

type PaginationProps = {
  totalPages: number;
  currentPage: number;
  onPageChange: (page: number) => void;
};

const Pagination: React.FC<PaginationProps> = ({
  totalPages,
  currentPage,
  onPageChange,
}) => {
  const goPrev = () => {
    if (currentPage > 1) onPageChange(currentPage - 1);
  };

  const goNext = () => {
    if (currentPage < totalPages) onPageChange(currentPage + 1);
  };

  return (
    <div className="flex items-center gap-4 mt-6">
      {/* LEFT ARROW */}
      <button
        onClick={goPrev}
        disabled={currentPage === 1}
        className={`
         p-4 px-4 py-4 rounded-full bg-[#F9F9F9] shadow-md group relative overflow-hidden
          disabled:opacity-40 disabled:cursor-not-allowed
        `}
      >
        {/* Fill Animation */}
        <span
          className="absolute bottom-0 left-0 w-full h-0 bg-primaryHover rounded-full 
          transition-all duration-300 group-hover:h-full"
        ></span>

        {/* Inline SVG Icon */}
        <svg
          className="w-5 h-5 relative z-10"
          viewBox="0 0 20 20"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <path
            d="M12 4 L6 10 L12 16"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>

      {/* PAGE NUMBERS */}
      {Array.from({ length: totalPages }, (_, index) => {
        const page = index + 1;

        return (
          <button
            key={page}
            onClick={() => onPageChange(page)}
            className={`
              relative p-4 px-6 py-4 shadow-md rounded-full overflow-hidden group
              transition-all duration-300 bg-[#F9F9F9]
              ${currentPage === page ? "text-white" : "text-black"}
            `}
          >
            {/* Fill Animation */}
            <span
              className={`
                absolute bottom-0 left-0 w-full bg-primaryHover transition-all duration-300 rounded-full
                ${currentPage === page ? "h-full" : "h-0   group-hover:h-full"}
              `}
            ></span>

            {/* Text */}
            <span className="relative z-10">{page}</span>
          </button>
        );
      })}

      {/* RIGHT ARROW */}
      <button
        onClick={goNext}
        disabled={currentPage === totalPages}
        className={`
           p-4 px-4 py-4 bg-[#F9F9F9] rounded-full shadow-md group relative overflow-hidden
          disabled:opacity-40 disabled:cursor-not-allowed
        `}
      >
        <span
          className="absolute bottom-0 left-0 w-full h-0 bg-primaryHover rounded-full 
          transition-all duration-300 group-hover:h-full"
        ></span>

        {/* Inline SVG Icon */}
        <svg
          className="w-5 h-5 relative z-10"
          viewBox="0 0 20 20"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <path
            d="M8 4 L14 10 L8 16"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>
    </div>
  );
};

export default Pagination;
