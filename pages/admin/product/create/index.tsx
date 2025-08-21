
import { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { userRequest } from '@/utils/request-utils';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { Button } from "@/components/ui/button";
import { Badge } from '@/components/ui/badge';
import Image from 'next/image';
import { ImageWithOverlay } from '@/components/image-overlay';
import { Delete, Hand } from 'lucide-react';
import { toast } from '@/components/ui/use-toast';




const formSchema = z.object({

    name: z.string().min(2, { message: "Input Value is required" }),
    vin: z.string().min(2, { message: "Input Value is required" }),
    lot: z.string().min(2, { message: "Input Value is required" }),
    drive_type: z.string().min(2, { message: "Input Value is required" }),
    engine: z.string().min(2, { message: "Input Value is required" }),
    fuel_type: z.string().min(2, { message: "Input Value is required" }),
    key_type: z.string().min(2, { message: "Input Value is required" }),
    makes: z.string().min(2, { message: "Input Value is required" }),
    model: z.string().min(2, { message: "Input Value is required" }),
    transmission: z.string().min(2, { message: "Input Value is required" }),
    odometer_to_string: z.string().min(2, { message: "Input Value is required" }),
    start_code: z.string().min(2, { message: "Input Value is required" }),
    primary_damage: z.string().min(2, { message: "Input Value is required" }),
    secondary_damage: z.string().min(2, { message: "Input Value is required" }),
    final_bid_formatted: z.string().min(2, { message: "Input Value is required" }),
    cylindres: z.string().min(2, { message: "Input Value is required" }),
});

function ProductCreate() {

    const router = useRouter();
    //set states
    const [files, setFiles] = useState<File[]>([]);
    const [objectURLs, setObjectURLs] = useState<string[]>([]);
    const [successEditProduct, setSuccessEditProduct] = useState<boolean>(false)



    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            name: "",
            vin: "",
            lot: "",
            drive_type: "",
            engine: "",
            fuel_type: "",
            start_code: "",
            key_type: "",
            makes: "",
            model: "",
            transmission: "",
            odometer_to_string: "",
            primary_damage: "",
            secondary_damage: "",
            final_bid_formatted: "",
            cylindres: "",
            
        },
    })





    const splitImageSrc = (src: string) => {
        const parts = src.split('public');
        if (parts.length === 2) {
            return parts[1];
        }
        return src;
    };



    async function onSubmit(values: z.infer<typeof formSchema>) {
        const changedValues: any = {};

        // Iterate through each field in the form
        Object.entries(values).forEach(([key, value]) => {
            // Check if the value has changed and is not an empty string
            if (value !== "") {
                changedValues[key] = value;
            }
        });

        if (files.length === 0 && objectURLs.length === 0 && Object.values(changedValues).length === 0) {
            toast({
                title: "Error",
                description: "Please select an image or edit at least one field!",
                duration: 5000,
            });
            return;

        }

        if (files.length > 0) {
            const formData = new FormData();

            files.forEach((file, index) => {
                const filename = `${values?.vin}_${values?.name}_${index}.jpg`;
                formData.append('files', file, filename);
            })


            try {
                const assetsResponse = await userRequest.post(
                    `/api/admin/product/assets/create?${values?.vin ? "vin=" + values?.vin : ""}`,
                    formData,
                    {
                        headers: {
                            'Content-Type': 'multipart/form-data',
                        },
                    }
                );

                const products = { ...changedValues, imgUrls: assetsResponse?.data?.filenames };
                const response = await userRequest.post(`/api/admin/product/create`, products);

                if (response.status == 200) {
                    setSuccessEditProduct(true);
                    router.push('/admin/products');
                }

            } catch (err) { }
        } else {
            try {
                toast({
                    title: "Error",
                    description: "Please select an image!",
                    duration: 5000,
                });
                return;
            } catch (err) { }
        }

    }
    useEffect(() => {
        // Clean up the URLs when the component unmounts or the file changes
        return () => {
            objectURLs.forEach(URL.revokeObjectURL);
        };
    }, [objectURLs]);


    const removeImageFile = (index: number) => {
        const updatedFiles = [...files];
        const updatedObjectURLs = [...objectURLs];

        updatedFiles.splice(index, 1);
        updatedObjectURLs.splice(index, 1);

        setFiles(updatedFiles);
        setObjectURLs(updatedObjectURLs);
    };



    const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const selectedFiles = event.target.files;
        if (selectedFiles) {
            const newFiles: File[] = Array.from(selectedFiles);
            setFiles((prevFiles) => [...prevFiles, ...newFiles]);
            const urls = newFiles.map((file) => URL.createObjectURL(file));
            setObjectURLs((prevObjectURLs) => [...prevObjectURLs, ...urls]);
        }
    };

    useEffect(() => {
        if (successEditProduct) {
            toast({
                title: "Success",
                description: "Product Edited Successfully",
                duration: 3000,
            })

        }

    }, [successEditProduct]);



    return (
        <div className="w-full">
            <Badge className='p-3   m-8 items-center'>Edit Product</Badge>
            <div className="md:w-1/2 w-[80%] mx-auto justify-center items-center p-8 m-2 py-10">
                <div>
                    <label className="flex items-center p-10 mr-2">
                        <span className="p-2 mr-2 cursor-pointer bg-gray-800 text-white rounded-md hover:bg-gray-900">Choose/Browse...</span>
                        <Input type="file" multiple onChange={handleFileChange} style={{ display: 'none' }} />
                    </label>
                    {objectURLs && (
                        <div className='flex justify-center items-center h-[40vh] w-full overflow-scroll gap-10'>

                            <div className=" flex flex-col h-full  md:grid md:grid-cols-3  gap-y-2 gap-3 ">
                                {objectURLs.map((url, index) => (
                                    <div key={index} className='relative rounded-sm  '>
                                        <Image
                                            width={150}
                                            height={150}
                                            className='w-[150px] h-[150px]   rounded-sm object-cover object-center'
                                            src={url}
                                            alt=""
                                        />
                                        <span
                                            onClick={() => removeImageFile(index)}
                                            className={`${index > 4 ? 'bottom-0' : ''} absolute right-0 cursor-pointer  text-red-600`}

                                        >
                                            <Delete size={20} />
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
                <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8 ">

                        <FormField
                            control={form.control}
                            name="name"
                            render={({ field }) => (
                                <FormItem >
                                    <FormLabel>Name</FormLabel>
                                    <FormControl>
                                        <Input placeholder={"None"} {...field} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="vin"
                            render={({ field }) => (
                                <FormItem >
                                    <FormLabel>Vin</FormLabel>
                                    <FormControl>
                                        <Input placeholder={"None"} {...field} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="lot"
                            render={({ field }) => (
                                <FormItem >
                                    <FormLabel>Lot</FormLabel>
                                    <FormControl>
                                        <Input placeholder={"None"} {...field} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="odometer_to_string"
                            render={({ field }) => (
                                <FormItem >
                                    <FormLabel>Odometer</FormLabel>
                                    <FormControl>
                                        <Input placeholder={"None"} {...field} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="final_bid_formatted"
                            render={({ field }) => (
                                <FormItem >
                                    <FormLabel>Price</FormLabel>
                                    <FormControl>
                                        <Input placeholder={"None"} {...field} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="drive_type"
                            render={({ field }) => (
                                <FormItem className='flex flex-col  gap-1 '>
                                <FormLabel>Drive Type </FormLabel>
                                <FormControl>
                                    <DropdownMenu>
                                        <DropdownMenuTrigger>
                                            <DropdownMenuLabel className='border border-gray-300 rounded ' >{field.value ? field.value : "None"}</DropdownMenuLabel>
                                        </DropdownMenuTrigger>
                                        <DropdownMenuContent>
                                            <DropdownMenuItem onSelect={() => field.onChange("AWD")}>AWD</DropdownMenuItem>
                                            <DropdownMenuItem onSelect={() => field.onChange("FWD")}>FWD</DropdownMenuItem>
                                            <DropdownMenuItem onSelect={() => field.onChange("RWD")}>RWD</DropdownMenuItem>
                                            <DropdownMenuItem onSelect={() => field.onChange("4WD")}>4WD</DropdownMenuItem>
                                        </DropdownMenuContent>
                                    </DropdownMenu>
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                            )}
                        />

                        <FormField
                            control={form.control}
                            name="transmission"
                            render={({ field }) => (
                                <FormItem className='flex flex-col  gap-1' >
                                    <FormLabel>Transmission</FormLabel>
                                    <FormControl>
                                        <DropdownMenu>
                                            <DropdownMenuTrigger>
                                                <DropdownMenuLabel className='border border-gray-300 rounded ' >{field.value ? field.value : "None"}</DropdownMenuLabel>
                                            </DropdownMenuTrigger>
                                            <DropdownMenuContent>
                                                <DropdownMenuItem onSelect={() => field.onChange("Automatic")}>Automatic</DropdownMenuItem>
                                                <DropdownMenuItem onSelect={() => field.onChange("Manual")}>Manual</DropdownMenuItem>
                                                <DropdownMenuItem onSelect={() => field.onChange("CVT")}>CVT</DropdownMenuItem>
                                            </DropdownMenuContent>
                                        </DropdownMenu>
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />


                        <FormField
                            control={form.control}
                            name="cylindres"
                            render={({ field }) => (
                                <FormItem className='flex flex-col  gap-1'>
                                    <FormLabel>Cylindres</FormLabel>
                                    <FormControl>
                                        <DropdownMenu>
                                            <DropdownMenuTrigger>
                                                <DropdownMenuLabel className='border border-gray-300 rounded ' >{field.value ? field.value : "None"}</DropdownMenuLabel>
                                            </DropdownMenuTrigger>
                                            <DropdownMenuContent>
                                                <DropdownMenuItem onSelect={() => field.onChange("2cyl")}>2cyl</DropdownMenuItem>
                                                <DropdownMenuItem onSelect={() => field.onChange("3cyl")}>3cyl</DropdownMenuItem>
                                                <DropdownMenuItem onSelect={() => field.onChange("4cyl")}>4cyl</DropdownMenuItem>
                                                <DropdownMenuItem onSelect={() => field.onChange("5cyl")}>5cyl</DropdownMenuItem>
                                                <DropdownMenuItem onSelect={() => field.onChange("8cyl")}>8cyl</DropdownMenuItem>
                                                <DropdownMenuItem onSelect={() => field.onChange("9cyl")}>9cyl</DropdownMenuItem>
                                                <DropdownMenuItem onSelect={() => field.onChange("10cyl")}>10cyl</DropdownMenuItem>
                                                <DropdownMenuItem onSelect={() => field.onChange("11cyl")}>11yl</DropdownMenuItem>
                                                <DropdownMenuItem onSelect={() => field.onChange("12cyl")}>12yl</DropdownMenuItem>
                                            </DropdownMenuContent>
                                        </DropdownMenu>
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="fuel_type"
                            render={({ field }) => (
                                <FormItem  className='flex flex-col  gap-1'>
                                    <FormLabel>Fuel Type</FormLabel>
                                    <FormControl>
                                    <DropdownMenu>
                                        <DropdownMenuTrigger>
                                            <DropdownMenuLabel className='border border-gray-300 rounded ' >{field.value ? field.value : "None"}</DropdownMenuLabel>
                                        </DropdownMenuTrigger>
                                        <DropdownMenuContent>
                                            <DropdownMenuItem onSelect={() => field.onChange("Other")}>Other</DropdownMenuItem>
                                            <DropdownMenuItem onSelect={() => field.onChange("Gas")}>Gas</DropdownMenuItem>
                                            <DropdownMenuItem onSelect={() => field.onChange("Diesel")}>Diesel</DropdownMenuItem>
                                            <DropdownMenuItem onSelect={() => field.onChange("Electric")}>Electric</DropdownMenuItem>
                                            <DropdownMenuItem onSelect={() => field.onChange("hybrid")}>hybrid</DropdownMenuItem>
                                        </DropdownMenuContent>
                                    </DropdownMenu>
                                </FormControl>
                                <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="engine"
                            render={({ field }) => (
                                <FormItem >
                                    <FormLabel>Engine</FormLabel>
                                    <FormControl>
                                        <Input placeholder={"None"} {...field} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="makes"
                            render={({ field }) => (
                                <FormItem >
                                    <FormLabel>Makes</FormLabel>
                                    <FormControl>
                                        <Input placeholder={"None"} {...field} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="model"
                            render={({ field }) => (
                                <FormItem >
                                    <FormLabel>Models</FormLabel>
                                    <FormControl>
                                        <Input placeholder={"None"} {...field} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />

                        <FormField
                            control={form.control}
                            name="key_type"
                            render={({ field }) => (
                                <FormItem className='flex flex-col  gap-1 '>
                                    <FormLabel>Key</FormLabel>
                                    <FormControl>
                                        <DropdownMenu>
                                            <DropdownMenuTrigger>
                                                <DropdownMenuLabel className='border border-gray-300 rounded ' >{field.value ? field.value : "None"}</DropdownMenuLabel>
                                            </DropdownMenuTrigger>
                                            <DropdownMenuContent>
                                                <DropdownMenuItem onSelect={() => field.onChange("Present")}>Present</DropdownMenuItem>
                                                <DropdownMenuItem onSelect={() => field.onChange("Missing")}>Missing</DropdownMenuItem>
                                            </DropdownMenuContent>
                                        </DropdownMenu>
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />

                        <FormField
                            control={form.control}
                            name="start_code"
                            render={({ field }) => (
                                <FormItem className='flex flex-col  gap-1' >
                                    <FormLabel>Start Code</FormLabel>
                                    <FormControl>
                                        <DropdownMenu>
                                            <DropdownMenuTrigger>
                                                <DropdownMenuLabel className='border border-gray-300 rounded ' >{field.value ? field.value : "None"}</DropdownMenuLabel>
                                            </DropdownMenuTrigger>
                                            <DropdownMenuContent>
                                                <DropdownMenuItem onSelect={() => field.onChange("Starts")}>Starts</DropdownMenuItem>
                                                <DropdownMenuItem onSelect={() => field.onChange("Run and Drive")}>Run and Drive</DropdownMenuItem>
                                                <DropdownMenuItem onSelect={() => field.onChange("Engine Start Program")}>Engine Start Program</DropdownMenuItem>
                                                <DropdownMenuItem onSelect={() => field.onChange("Stationary")}>Stationary</DropdownMenuItem>
                                            </DropdownMenuContent>
                                        </DropdownMenu>
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />




                        <FormField
                            control={form.control}
                            name="primary_damage"
                            render={({ field }) => (
                                <FormItem className='flex flex-col  gap-1 '>
                                    <FormLabel>Primary Damage</FormLabel>
                                    <FormControl>
                                        <DropdownMenu>
                                            <DropdownMenuTrigger>
                                                <DropdownMenuLabel className='border border-gray-300 rounded ' >{field.value ? field.value : "None"}</DropdownMenuLabel>
                                            </DropdownMenuTrigger>
                                            <DropdownMenuContent>
                                                <DropdownMenuItem onSelect={() => field.onChange("all over")}>All Over</DropdownMenuItem>
                                                <DropdownMenuItem onSelect={() => field.onChange("Biohazard/Chemical")}>
                                                    Biohazard/Chemical
                                                </DropdownMenuItem>
                                                <DropdownMenuItem onSelect={() => field.onChange("None")}>None</DropdownMenuItem>
                                                <DropdownMenuItem onSelect={() => field.onChange("Burn")}>Burn</DropdownMenuItem>
                                                <DropdownMenuItem onSelect={() => field.onChange("Burn – Engine")}>Burn – Engine</DropdownMenuItem>
                                                <DropdownMenuItem onSelect={() => field.onChange("Burn – Interior")}>Burn – Interior</DropdownMenuItem>
                                                <DropdownMenuItem onSelect={() => field.onChange("Damage History")}>Damage History</DropdownMenuItem>
                                                <DropdownMenuItem onSelect={() => field.onChange("Frame Damage")}>Frame Damage</DropdownMenuItem>
                                                <DropdownMenuItem onSelect={() => field.onChange("Front & rear")}>Front & rear</DropdownMenuItem>
                                                <DropdownMenuItem onSelect={() => field.onChange("Front End")}>Front End</DropdownMenuItem>
                                                <DropdownMenuItem onSelect={() => field.onChange("Hail")}>Hail</DropdownMenuItem>
                                                <DropdownMenuItem onSelect={() => field.onChange("Mechanical")}>Mechanical</DropdownMenuItem>
                                                <DropdownMenuItem onSelect={() => field.onChange("Minor Dents/Scratches")}>
                                                    Minor Dents/Scratches
                                                </DropdownMenuItem>
                                                <DropdownMenuItem onSelect={() => field.onChange("Missing/Altered Vin")}>
                                                    Missing/Altered Vin
                                                </DropdownMenuItem>
                                                <DropdownMenuItem onSelect={() => field.onChange("Normal Wear")}>Normal Wear</DropdownMenuItem>
                                                <DropdownMenuItem onSelect={() => field.onChange("Partial Repair")}>Partial Repair</DropdownMenuItem>
                                                <DropdownMenuItem onSelect={() => field.onChange("Rear End")}>Rear End</DropdownMenuItem>
                                                <DropdownMenuItem onSelect={() => field.onChange("Rejected Repair")}>Rejected Repair</DropdownMenuItem>
                                                <DropdownMenuItem onSelect={() => field.onChange("Replaced Vin")}>Replaced Vin</DropdownMenuItem>
                                                <DropdownMenuItem onSelect={() => field.onChange("Rollover")}>Rollover</DropdownMenuItem>
                                                <DropdownMenuItem onSelect={() => field.onChange("Side")}>Side</DropdownMenuItem>
                                                <DropdownMenuItem onSelect={() => field.onChange("Stripped")}>Stripped</DropdownMenuItem>
                                                <DropdownMenuItem onSelect={() => field.onChange("Top/Roof")}>Top/Roof</DropdownMenuItem>
                                                <DropdownMenuItem onSelect={() => field.onChange("Undercarriage")}>Undercarriage</DropdownMenuItem>
                                                <DropdownMenuItem onSelect={() => field.onChange("Unknown")}>Unknown</DropdownMenuItem>
                                                <DropdownMenuItem onSelect={() => field.onChange("Vandalism")}>Vandalism</DropdownMenuItem>
                                                <DropdownMenuItem onSelect={() => field.onChange("electrical")}>Electrical</DropdownMenuItem>
                                                <DropdownMenuItem onSelect={() => field.onChange("Water/Flood")}>Water/Flood</DropdownMenuItem>
                                                <DropdownMenuItem onSelect={() => field.onChange("Storm Damage")}>Storm Damage</DropdownMenuItem>
                                            </DropdownMenuContent>
                                        </DropdownMenu>
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="secondary_damage"
                            render={({ field }) => (
                                <FormItem className='flex flex-col  gap-1 '>
                                    <FormLabel>Secondary Damage</FormLabel>
                                    <FormControl>
                                        <DropdownMenu>
                                            <DropdownMenuTrigger>
                                                <DropdownMenuLabel className='border border-gray-300 rounded ' >{field.value ? field.value : "None"}</DropdownMenuLabel>
                                            </DropdownMenuTrigger>
                                            <DropdownMenuContent>
                                                <DropdownMenuItem onSelect={() => field.onChange("all over")}>All Over</DropdownMenuItem>
                                                <DropdownMenuItem onSelect={() => field.onChange("Biohazard/Chemical")}>
                                                    Biohazard/Chemical
                                                </DropdownMenuItem>
                                                <DropdownMenuItem onSelect={() => field.onChange("None")}>None</DropdownMenuItem>
                                                <DropdownMenuItem onSelect={() => field.onChange("Burn")}>Burn</DropdownMenuItem>
                                                <DropdownMenuItem onSelect={() => field.onChange("Burn – Engine")}>Burn – Engine</DropdownMenuItem>
                                                <DropdownMenuItem onSelect={() => field.onChange("Burn – Interior")}>Burn – Interior</DropdownMenuItem>
                                                <DropdownMenuItem onSelect={() => field.onChange("Damage History")}>Damage History</DropdownMenuItem>
                                                <DropdownMenuItem onSelect={() => field.onChange("Frame Damage")}>Frame Damage</DropdownMenuItem>
                                                <DropdownMenuItem onSelect={() => field.onChange("Front & rear")}>Front & rear</DropdownMenuItem>
                                                <DropdownMenuItem onSelect={() => field.onChange("Front End")}>Front End</DropdownMenuItem>
                                                <DropdownMenuItem onSelect={() => field.onChange("Hail")}>Hail</DropdownMenuItem>
                                                <DropdownMenuItem onSelect={() => field.onChange("Mechanical")}>Mechanical</DropdownMenuItem>
                                                <DropdownMenuItem onSelect={() => field.onChange("Minor Dents/Scratches")}>
                                                    Minor Dents/Scratches
                                                </DropdownMenuItem>
                                                <DropdownMenuItem onSelect={() => field.onChange("Missing/Altered Vin")}>
                                                    Missing/Altered Vin
                                                </DropdownMenuItem>
                                                <DropdownMenuItem onSelect={() => field.onChange("Normal Wear")}>Normal Wear</DropdownMenuItem>
                                                <DropdownMenuItem onSelect={() => field.onChange("Partial Repair")}>Partial Repair</DropdownMenuItem>
                                                <DropdownMenuItem onSelect={() => field.onChange("Rear End")}>Rear End</DropdownMenuItem>
                                                <DropdownMenuItem onSelect={() => field.onChange("Rejected Repair")}>Rejected Repair</DropdownMenuItem>
                                                <DropdownMenuItem onSelect={() => field.onChange("Replaced Vin")}>Replaced Vin</DropdownMenuItem>
                                                <DropdownMenuItem onSelect={() => field.onChange("Rollover")}>Rollover</DropdownMenuItem>
                                                <DropdownMenuItem onSelect={() => field.onChange("Side")}>Side</DropdownMenuItem>
                                                <DropdownMenuItem onSelect={() => field.onChange("Stripped")}>Stripped</DropdownMenuItem>
                                                <DropdownMenuItem onSelect={() => field.onChange("Top/Roof")}>Top/Roof</DropdownMenuItem>
                                                <DropdownMenuItem onSelect={() => field.onChange("Undercarriage")}>Undercarriage</DropdownMenuItem>
                                                <DropdownMenuItem onSelect={() => field.onChange("Unknown")}>Unknown</DropdownMenuItem>
                                                <DropdownMenuItem onSelect={() => field.onChange("Vandalism")}>Vandalism</DropdownMenuItem>
                                                <DropdownMenuItem onSelect={() => field.onChange("electrical")}>Electrical</DropdownMenuItem>
                                                <DropdownMenuItem onSelect={() => field.onChange("Water/Flood")}>Water/Flood</DropdownMenuItem>
                                                <DropdownMenuItem onSelect={() => field.onChange("Storm Damage")}>Storm Damage</DropdownMenuItem>
                                            </DropdownMenuContent>
                                        </DropdownMenu>
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <Button className='w-full' type="submit">Save</Button>
                    </form>
                </Form>
            </div>

        </div>
    )
}

export default ProductCreate;
