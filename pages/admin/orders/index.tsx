import { DataTable } from "@/components/table/data-table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { userRequest } from "@/utils/request-utils";
import { ColumnDef } from "@tanstack/react-table";
import { MoreHorizontal } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";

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



 const ActionButtons = ({row}:{row:any}) => {
  const payment = row.original;
  const router = useRouter();

  const handleDeleteProduct = async (id: string) => {
    try {
      await userRequest.delete(`/api/admin/order/delete/${id}`);
      await router.push("/admin/orders");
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
          Copy Order Id
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem onClick={() => router.push(`/admin/order/edit/${payment.id}`)}>Edit</DropdownMenuItem>
        <DropdownMenuItem onClick={() => handleDeleteProduct(payment.id)}>Delete</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

export const columns: ColumnDef<Product>[] = [
  {
    accessorKey: "id",
    header: "ID",
  },
  {
    accessorKey:"hidden_car.vin",
    header:"VIN",
  },

  {
    accessorKey: "hidden_car.tag",
    header: "Tag/name",

  },
  {
    accessorKey: "payer_name",
    header: "Payer Name",
  },
  {
    accessorKey: "net_amount",
    header: "Net",
  },
  {
    accessorKey: "gross_amount",
    header: "Grosss",
  },
  {
    accessorKey: "paypal_fee",
    header: "Fee",
  },
  {
    accessorKey: "createdAt",
    header: "Created At",
  },

  {
    id: "actions",
    cell: ({ row }) => <ActionButtons row={row} />,
  },
]

function Orders() {
  const [ordersData, setOrdersData] = useState<any>([]);

  useEffect(() => {
    async function getOrdersForAdmins() {
      try {
        const res = await userRequest.get("/api/admin/order")
        setOrdersData(res?.data);
      } catch (err) {
        console.log(err);
      }
    }

    getOrdersForAdmins();

  }, []);

console.log(ordersData)



  return (
    <div className="container mx-auto py-10">
      <div className="flex items-center justify-between p-2 m-2">
      <Link href="/admin/orders/create">
        <Badge className="p-3 cursor-pointer" >Create New</Badge>
        </Link>
        </div>
       
      <DataTable columns={columns} data={ordersData} totalCount={"1050"} />
    </div>
  );
}


export default Orders;