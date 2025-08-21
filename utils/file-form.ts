export async function convertFormData (files:File[], singleProductData : any) {

    const formData = new FormData();

    files.forEach((file, index) => {
        
        const filename = `${singleProductData?.vin}_${singleProductData?.name}_${index}.jpg`;
        formData.append('file', files[index], filename);

    })
    return formData
}