import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectTrigger, SelectValue } from "@/components/ui/select";
import { MakeType } from "@/types/types";
import requestUtils from "@/utils/requestUtils";
import { X } from "lucide-react";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import { Alert, AlertDescription, AlertTitle } from "../ui/alert";




const MakeModelSelect = () => {
    const router = useRouter();
    const [makes, setMakes] = useState<MakeType[]>([]);
    const [models, setModels] = useState<MakeType[]>([]);
    const [selectedMake, setSelectedMake] = useState<string | null>(null);
    const [selectedModel, setSelectedModel] = useState<string | null>(null);
    const [searchCheck, setSearchCheck] = useState<string | null>(null);
    const [error, setError] = useState<boolean>(false);
    const [alert, setAlert] = useState<boolean>(false);

    useEffect(() => {
        requestUtils.getMakes(setMakes)
    }, [])

    const handleMakeChange = (make: string) => {
        setSelectedMake(make);
        setSelectedModel(null);
    };

    useEffect(() => {
        if (selectedMake) {
            requestUtils.getModels(setModels, selectedMake as string);
        }
    }, [selectedMake])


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
        <div className="w-full max-w-2xl mx-auto bg-black bg-opacity-80 p-6 rounded-lg shadow-lg text-white">

            <span className="text-2xl font-bold text-center text-gold-400 mb-6">
                Find Your Vehicle
            </span>

            <div className="space-y-4">
                {/* Make Selection */}
                <div className="flex items-center gap-2">
                    <Select onValueChange={handleMakeChange}>
                        <SelectTrigger className="w-1/2 bg-black" >
                            <SelectValue placeholder="Select Make" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectGroup>
                                <SelectLabel>Makes</SelectLabel>
                                {makes.map((make) => (
                                    <SelectItem key={make.id} value={make.make}>  {make.make}</SelectItem>
                                ))}
                            </SelectGroup>
                        </SelectContent>
                    </Select>

                    {/* Model Selection */}
                    <Select
                        onValueChange={(e) => setSelectedModel(e.toString())}

                        disabled={!models.length}
                    >
                        <SelectTrigger className="w-1/2 bg-black">
                            <SelectValue placeholder="Select Model" />
                        </SelectTrigger>
                        <SelectContent >
                            <SelectGroup>
                                <SelectLabel>Models</SelectLabel>
                                {models.map((model) => (
                                    <SelectItem value={model.model}>  {model.model}</SelectItem>
                                ))}
                            </SelectGroup>
                        </SelectContent>
                    </Select>
                </div>
                {/* Show Vehicles Button */}
                <Button
                    disabled={!selectedMake}
                    className="w-full bg-gradient-to-r from-gold-500 to-yellow-400 text-white hover:scale-105 transition-transform"
                >
                    <a href={`${selectedMake ? `/${selectedMake?.toLowerCase()}` : ""}${selectedModel ? `/${selectedModel?.toLowerCase()}` : ""}?page=1`}>Show {selectedMake} {selectedModel} Vehicles </a>
                </Button>
                <Input
                    type="text"
                    placeholder="Enter VIN Number (VIN number Must Be in 17 characters)"
                    className="w-full border border-gold-500 focus:ring focus:ring-gold-400 bg-gray-900"
                    onChange={(e) => setSearchCheck(e.target.value)}
                />
                <Button className="w-full bg-gradient-to-r from-gold-500 to-yellow-400 text-white hover:scale-105 transition-transform"
                    disabled={!searchCheck}
                    onClick={handleCheckVinByNavigate}
                >
                    Search VIN
                </Button>
                {error && <div className="text-red-500 text-center flex items-center gap-2"> VIN not found <X onClick={() => setError(false)} /> </div>}
                {alert && <Alert variant="destructive">
                    <X onClick={() => setAlert(false)} className="h-4 w-4 " />

                    <AlertTitle>Oops!</AlertTitle>
                    <AlertDescription>
                        Please enter a valid VIN (VIN Must Be in 17 characters)
                    </AlertDescription>
                </Alert>}
            </div>
        </div>
    );
};

export default MakeModelSelect;