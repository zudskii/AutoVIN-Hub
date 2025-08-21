import { CarType } from "@/types/types";

export const renderEngineRendered = (singleProductData: CarType) => {
    let specs = singleProductData?.specs;
    // : specs is already a valid object with engine_rendered
    if (specs && typeof specs === 'object' && specs?.engine_rendered) {
        return specs?.engine_rendered;
    }

    //  specs is a string that needs to be parsed
    if (typeof specs === 'string') {
        try {
            const parsedSpecs = JSON.parse(specs);
            return parsedSpecs?.engine_rendered || '-';
        } catch (error) {
            return '-'; // Fallback if parsing fails
        }
    }

    //  specs is null or undefined
    return '-';
};