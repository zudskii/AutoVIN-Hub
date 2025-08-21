import VehicleCatalog from '@/components/vehicle-catalog/car-catalog'
import { typeofundefined } from '@/typeofundefined';
import { CarType } from '@/types/types';
import requestUtils from '@/utils/requestUtils';
import { GetServerSideProps } from 'next';
import React from 'react'

function MakeModel({ carData }: { carData: { vehicleProducts: CarType[], suggestData?: CarType[], oldYearData?: CarType[] } }) {
    return (
        <div>
            <VehicleCatalog carData={carData} />
        </div>
    )
}

export default MakeModel

export const getServerSideProps: GetServerSideProps = async (context) => {

    const { make, model, page } = context.query;


    if (!page || isNaN(Number(page)) || page === "") {
        return {
            redirect: {
                destination: `/${make}/${model}?page=1`,
                permanent: true, // This sets the redirect to 301 (permanent)
            },
        };
    }
    if ([make, model].some(value => typeofundefined.includes(value as string))) {
        return {
            redirect: {
                destination: "/",
                statusCode: 301
            }
        }
    }



    try {

        const response = await requestUtils?._getProductsByUpdate(make as string, model as string, "all-years", page as number | string);


        return {
            props: {
                carData: {
                    vehicleProducts: response?.data,
                    suggestData: [],
                    oldYearData: []
                }
            },
        };

    } catch {
        return {
            props: {
                carData: {
                    vehicleProducts: [],
                    suggestData: [],
                    oldYearData: []
                }

            },
        };
    }
};                                                                                      