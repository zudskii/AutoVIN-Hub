import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectTrigger, SelectValue } from "@/components/ui/select";
import { MakeType } from "@/types/types";
import requestUtils from "@/utils/requestUtils";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";




const MakeModelSearch = () => {
    const router = useRouter();
    const [makes, setMakes] = useState<MakeType[]>([]);
    const [models, setModels] = useState<MakeType[]>([]);
    const [selectedMake, setSelectedMake] = useState<string | null>(null);
    const [selectedModel, setSelectedModel] = useState<string | null>(null);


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



    return (
        <div className="  w-full md:w-[50%]  rounded-lg shadow-lg text-white">

            <div className="w-full  space-y-4 ">
                {/* Make Selection */}
                <div className="  flex md:flex-row flex-col items-center gap-1">
                    <Select onValueChange={handleMakeChange}>
                        <SelectTrigger className=" bg-black" >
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
                        <SelectTrigger className=" bg-black">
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
                    <Button
                        disabled={!selectedMake}
                        className="w-full bg-gradient-to-r from-gold-500 to-yellow-400 text-white hover:scale-105 transition-transform"
                    >
                        <a href={`${selectedMake ? `/${selectedMake?.toLowerCase()}` : ""}${selectedModel ? `/${selectedModel?.toLowerCase()}` : ""}?page=1`}>Show Vehicles </a>
                    </Button>
                </div>

            </div>
        </div>
    );
};

export default MakeModelSearch;