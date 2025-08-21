import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import requestUtils from "@/utils/requestUtils";
import { X } from "lucide-react";
import { useRouter } from "next/router";
import { useState } from "react";
import { Alert, AlertDescription, AlertTitle } from "../ui/alert";

function VinSearchComponent() {
    const router = useRouter();
    const [searchCheck, setSearchCheck] = useState<string | null>(null);
    const [error, setError] = useState<boolean>(false);
    const [alert, setAlert] = useState<boolean>(false);

    const handleCheckVinByNavigate = async () => {
        if (searchCheck?.length !== 17) return setAlert(true);
        if (searchCheck) {
            setAlert(false);
            await requestUtils._getProductByVin(searchCheck).then((data) => {
                if (data?.response?.status === 403) {
                    return setError(true);
                }
                router.push(`/${data?.makes?.toLowerCase()}/${data.model?.toLowerCase()}/${data?.vin}`)
            });
        }
    };

    return (
        <div className="w-full md:1/2 relative">
            <Input
                type="text"
                placeholder="Enter VIN Number (VIN number Must Be in 17 characters)"
                className="w-full p-2  text-white border-none  bg-gray-900"
                onChange={(e) => setSearchCheck(e.target.value)}
            />
            <div className=" absolute right-0 top-0  ">
                <Button className="w-full bg-gradient-to-r from-gold-500 to-yellow-400 text-white hover:scale-105 transition-transform"
                    disabled={!searchCheck}
                    onClick={handleCheckVinByNavigate}
                >
                    Search VIN
                </Button>
            </div>
            {error && <Alert variant="destructive" className="absolute top-10 bg-gray-900">
                <X onClick={() => setError(false)} className="h-4 w-4 " />
                <AlertTitle>Oops!</AlertTitle>
                <AlertDescription>
                    VIN not found
                </AlertDescription>
            </Alert>}
            {alert && <Alert variant="destructive" className="absolute top-10 bg-gray-900">
                <X onClick={() => setAlert(false)} className="h-4 w-4 " />

                <AlertTitle>Oops!</AlertTitle>
                <AlertDescription>
                    Please enter a valid VIN (VIN Must Be in 17 characters)
                </AlertDescription>
            </Alert>}
        </div>
    )
}

export default VinSearchComponent
