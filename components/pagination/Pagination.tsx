import { FaAngleDoubleLeft, FaAngleLeft, FaAngleRight, FaAngleDoubleRight } from "react-icons/fa";


const Pagination = ({ currentPage, totalPages, params }) => {
    const pageNumbers: any = [];
    const { makes } = params;

    // Define the range of pages to display
    const maxPagesToShow = 10;
    let startPage = Math.max(1, currentPage - Math.floor(maxPagesToShow / 2));
    let endPage = startPage + maxPagesToShow - 1;

    if (endPage > totalPages) {
        endPage = totalPages;
        startPage = Math.max(1, endPage - maxPagesToShow + 1);
    }

    for (let i = startPage; i <= endPage; i++) {
        pageNumbers.push(i);
    }

    return (
        <div className="  flex justify-center items-center space-x-2 my-4">
            {/* First Page */}
            {currentPage > 1 && (
                <a
                    href={`/${makes?.toLowerCase()}?page=1`}

                    className="px-1 md:px-3 py-1 border rounded-full hover:bg-gray-200 flex items-center justify-center"
                    aria-label="First Page"
                >
                    <FaAngleDoubleLeft />
                </a>
            )}

            {/* Previous Page */}
            {currentPage > 1 && (
                <a
                    href={`/${makes?.toLowerCase()}?page=${currentPage - 1}`}

                    className="px-1 md:px-3 py-1 border rounded-full hover:bg-gray-200 flex items-center justify-center"
                    aria-label="Previous Page"
                >
                    <FaAngleLeft />
                </a>
            )}

            {/* Show ellipsis before the current range if not starting from 1 */}
            {startPage > 1 && (
                <>
                    <span className="px-1 md:px-3 py-1">...</span>
                </>
            )}

            {/* Page Numbers */}
            {pageNumbers.map((number: number) => (
                <a
                    key={number}
                    href={`/${makes?.toLowerCase()}?page=${number}`}

                    className={`px-1 md:px-3 py-1 border rounded-full ${currentPage === number ? "bg-blue-500 text-white" : "hover:bg-gray-200"
                        }`}
                >
                    {number}
                </a>
            ))}

            {/* Show ellipsis after the current range if not ending at totalPages */}
            {endPage < totalPages && (
                <>
                    <span className="px-3 py-1">...</span>
                </>
            )}

            {/* Next Page */}
            {currentPage < totalPages && (
                <a
                    href={`/${makes?.toLowerCase()}?page=${currentPage + 1}`}

                    className="px-1 md:px-3py-1 border rounded-full hover:bg-gray-200 flex items-center justify-center"
                    aria-label="Next Page"
                >
                    <FaAngleRight />
                </a>
            )}

            {/* Last Page */}
            {currentPage < totalPages && (
                <a
                    href={`/${makes?.toLowerCase()}?page=${totalPages}`}

                    className="px-1 md:px-3 py-1 border rounded-full hover:bg-gray-200 flex items-center justify-center"
                    aria-label="Last Page"
                >
                    <FaAngleDoubleRight />
                </a>
            )}
        </div>
    );
};

export default Pagination;
