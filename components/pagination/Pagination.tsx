import {
    Pagination,
    PaginationContent,
    PaginationEllipsis,
    PaginationItem,
    PaginationNext,
    PaginationPrevious,
  } from "../ui/pagination";
  
  const PaginationComponent = ({
    currentPage,
    totalPages,
    params,
  }: {
    currentPage: number;
    totalPages: number;
    params: any;
  }) => {
    const { make, model } = params;
  
    // Define the range of pages to display
    const maxPagesToShow = 5;
    let startPage = Math.max(1, currentPage - Math.floor(maxPagesToShow / 2));
    let endPage = startPage + maxPagesToShow - 1;
  
    if (endPage > totalPages) {
      endPage = totalPages;
      startPage = Math.max(1, endPage - maxPagesToShow + 1);
    }
  
    const generateLink = (page: number) => {
      const params = [make?.toLowerCase(), model?.toLowerCase()]
        .filter(Boolean) // Remove null or undefined values
        .join("/");
      return `/${params}?page=${page}`;
    };
  
    return (
      <Pagination className="flex justify-center items-center space-x-2 mt-4">
        <PaginationContent className="flex flex-wrap gap-2">
          {/* First Page Button */}
          {currentPage > 1 && (
            <PaginationItem>
              <PaginationPrevious href={generateLink(1)}>First</PaginationPrevious>
            </PaginationItem>
          )}
  
          {/* Previous Page Button */}
          {currentPage > 1 && (
            <PaginationItem>
              <PaginationPrevious href={generateLink(currentPage - 1)}>
                Previous
              </PaginationPrevious>
            </PaginationItem>
          )}
  
          {/* Ellipsis before the range */}
          {startPage > 1 && (
            <PaginationItem>
              <PaginationEllipsis />
            </PaginationItem>
          )}
  
          {/* Page Numbers */}
          {Array.from({ length: endPage - startPage + 1 }, (_, i) => i + startPage).map((page) => (
            <PaginationItem key={page}>
              <a
                href={generateLink(page)}
                className={`px-3 py-1 border rounded-full ${
                  currentPage === page ? "bg-blue-500 text-white" : "hover:bg-gray-200"
                }`}
              >
                {page}
              </a>
            </PaginationItem>
          ))}
  
          {/* Ellipsis after the range */}
          {endPage < totalPages && (
            <PaginationItem>
              <PaginationEllipsis />
            </PaginationItem>
          )}
  
          {/* Next Page Button */}
          {currentPage < totalPages && (
            <PaginationItem>
              <PaginationNext href={generateLink(currentPage + 1)}>Next</PaginationNext>
            </PaginationItem>
          )}
  
          {/* Last Page Button */}
          {currentPage < totalPages && (
            <PaginationItem>
              <PaginationNext href={generateLink(totalPages)}  >Last</PaginationNext>
            </PaginationItem>
          )}
        </PaginationContent>
      </Pagination>
    );
  };
  
  export default PaginationComponent;
  