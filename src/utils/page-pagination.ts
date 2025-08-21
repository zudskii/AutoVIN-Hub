import { NextFunction,  Response } from "express";
import ExtendedRequest from "../types/pagination-types";


export const paginationMiddleware = (pageSize:number) => {
    return (req:ExtendedRequest, _:Response, next:NextFunction) => {
      const pageNumber = parseInt(req.query.page as string) || 1; // Get the current page number from the query parameters
      const startIndex = (pageNumber - 1) * pageSize;
      const endIndex = startIndex + pageSize;
  
      // Attach pagination data to the request object
      req.pagination = {
        page: pageNumber,
        limit: pageSize,
        startIndex,
        endIndex
      };
  
      next(); // Call the next middleware
    };
  };

 