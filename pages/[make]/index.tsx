import VehicleCatalog from '@/components/vehicle-catalog/car-catalog'
import { typeofundefined } from '@/typeofundefined';
import { CarType } from '@/types/types';
import requestUtils from '@/utils/requestUtils';
import { GetServerSideProps } from 'next';
import React from 'react'

function MakePage({ carData }: { carData: { vehicleProducts: CarType[], suggestData?: CarType[], oldYearData?: CarType[] } }) {
    return (
        <div>
            <VehicleCatalog carData={carData} />
        </div>
    )
}

export default MakePage


export const getServerSideProps: GetServerSideProps = async (context) => {

    const { make, page } = context.query;


    if (!page || isNaN(Number(page)) || page === "") {
        return {
            redirect: {
                destination: `/${make}?page=1`,
                permanent: true, // This sets the redirect to 301 (permanent)
            },
        };
    }
    if ([make].some(value => typeofundefined.includes(value as string))) {
        return {
            redirect: {
                destination: "/",
                statusCode: 301
            }
        }
    }



    try {

        const response = await requestUtils?._getProductsByUpdate(make as string, "all-models", "all-years", page as number | string);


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