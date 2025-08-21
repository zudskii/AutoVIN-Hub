import { NextApiRequest } from "next";




interface ExtendedRequest extends NextApiRequest {
  pagination: {
    page: number;
    limit: number ;
    startIndex: number;
    endIndex: number;
  };
}

export default ExtendedRequest;