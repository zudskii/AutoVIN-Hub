import { v4 as uuidv4 } from "uuid";

export const generateUniqueId = (): string => {
    return uuidv4();
  };
  
  // Function to stop a long-running operation based on the operationId
 export  const stopLongRunningOperation = async (operationId: string): Promise<void> => {
    // Implement your logic to stop the specific operation associated with operationId
    // For example, you can use the operationId to identify and stop the corresponding process, task, or operation.
    console.log(`Stopping operation with ID: ${operationId}`);
    // Perform necessary actions to stop the operation...
  };