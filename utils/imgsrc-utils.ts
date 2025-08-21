import { CarType } from "@/types/types";

const PA = process.env.NEXT_PUBLIC_ASSETS_BASE_URL_WITHOUT_SLASH;



export const pictureSrcUpdate =(items:CarType) => {  
    if(!items?.folder_name && !items?.imgUrls[0]?.startsWith("public/")){
      return `${items?.imgUrls[0]}`
    }else{
     return `${items.imgUrls[0]?.startsWith("public/") ? PA : PA + "/"}${items?.folder_name ? `${items.imgUrls[0]?.startsWith("public/")?"":items?.folder_name}`: ""}/${items?.imgUrls[0]}`
    }
    
  }


  export const pictureSrcForProduct = (singleProductData: CarType,item: string) => {
     
    if(!singleProductData?.folder_name &&  !item.startsWith("public/")){
       return `${item}`
    }else{
       return  `${singleProductData?.folder_name ? PA + `${item?.startsWith("public/") ? "" : `/${singleProductData?.folder_name}`}/` : `${PA}/`}${item}`
    }
       
  }

  export const handleImageError = (e: React.ChangeEvent<HTMLImageElement>) => {
    e.target.src = `https://vinhistory.s3.us-west-2.amazonaws.com/public/admin/no-photo.jpg`;
  };