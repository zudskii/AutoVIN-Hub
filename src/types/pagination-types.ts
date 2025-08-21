import { Request } from "express";

interface ExtendedRequest extends Request {
  pagination?: {
    page: number;
    limit: number;
    startIndex: number;
    endIndex: number;
  };
}

export default ExtendedRequest;