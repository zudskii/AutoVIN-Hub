import { useEffect, useState } from "react";
import { DataTable } from "@/components/table/data-table";
import { Button } from "@/components/ui/button";
import { MoreHorizontal } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { userRequest } from "@/utils/request-utils";
import { ColumnDef } from "@tanstack/react-table";
import Image from "next/image";
import { Input } from "@/components/ui/input";
import axios from "axios";
import { useRouter } from "next/router";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import { toast } from "@/components/ui/use-toast";

type Product = {
  id: string
  amount: number
  vin: string
  imgUrls: string[]
  email: string
}
const splitImageSrc = (src: string) => {
  const parts = src.split('public');
  if (parts.length === 2) {
    return parts[1];
  }
  return src;
};


const ActionButtons =  ({ row }: {row:any}) => {
 const payment = row.original;
 const router = useRouter();

 const handleDeleteProduct = async (id: string) => {
   try {
     await userRequest.delete(`/api/admin/product/delete/${id}`);
     await router.push("/admin/products");
   } catch (err) {
     console.log(err);
   }
 }

 return (
   <DropdownMenu>
     <DropdownMenuTrigger asChild>
       <Button variant="ghost" className="h-8 w-8 p-0">
         <span className="sr-only">Open menu</span>
         <MoreHorizontal className="h-4 w-4" />
       </Button>
     </DropdownMenuTrigger>
     <DropdownMenuContent align="end">
       <DropdownMenuLabel>Actions</DropdownMenuLabel>
       <DropdownMenuItem
         onClick={() => navigator.clipboard.writeText(payment.vin)}
       >
         Copy VIN CODE
       </DropdownMenuItem>
       <DropdownMenuSeparator />
       <DropdownMenuItem onClick={() => router.push(`/admin/product/${payment.vin}`)}>Edit</DropdownMenuItem>
       <DropdownMenuItem onClick={() => handleDeleteProduct(payment.id)}>Delete</DropdownMenuItem>
     </DropdownMenuContent>
   </DropdownMenu>
 )
}


export const columns: ColumnDef<Product>[] = [
  {
    accessorKey: "tag",
    header: "Tag",
  },
  {
    accessorKey: "name",
    header: "Name",
  },
  {
    accessorKey: "imgUrls",
    header: "Image",
    cell: ({ row }) => {
      const product = row.original;
      return (
        <>
          <Image src={product?.imgUrls?.[0]?.startsWith("public") ? `${process.env.NEXT_PUBLIC_AWS_S3}${product?.imgUrls[0]}`: product?.imgUrls[0]} alt="" width={50} height={50} className="w-[50px] h-[50px] object-center rounded-md" />
        </>
      )
    }
  },
  {
    accessorKey: "vin",
    header: "Vin",
  },
  {
    accessorKey: "lot",
    header: "lot",
  },

  {
    id: "actions",
    cell: (props) => <ActionButtons {...props}  />,
  },
]


function Products() {
  const [productData, setProductData] = useState<any>([]);
  const [searchByVinCode, setSearchByVinCode] = useState<string>("");
  const [productLength, setProductLength] = useState<string>("");
  useEffect(() => {
    async function getProductsForAdmin() {
      try {
        const res = await userRequest.get("/api/admin/products")
        setProductData(res?.data?.data);
        setProductLength(res?.data?.totalLength);
      } catch (err) {
        console.log(err);
      }
    }
  
    async function getProductsSearchForAdmin() {
     
      try {
        const res = await userRequest.get(`/api/admin/product?vin=${searchByVinCode}`)
        setProductData([res?.data]);
      } catch (err) {
        toast({
          title: "Error",
          description: "Product Not Found",
          variant: "destructive",
        })
      }
    

  } 
   if (searchByVinCode === "") {
      getProductsForAdmin();
    }else{
      getProductsSearchForAdmin();
    }
 
  }, [searchByVinCode]);


  return (
    <div className="container mx-auto py-10">
      <div className="flex items-center justify-between p-2 m-2">
      <Input
        placeholder="Filter by vin..."
        value={searchByVinCode}
        onChange={(event) =>
          setSearchByVinCode(event.target.value)
        }
        className="max-w-sm"
      />
      <Link href="/admin/product/create">
        <Badge className="p-3 cursor-pointer" >Create New</Badge>
        </Link>
        </div>
       
      <DataTable columns={columns} data={productData} totalCount={productLength} />
    </div>
  );
}


export default Products;