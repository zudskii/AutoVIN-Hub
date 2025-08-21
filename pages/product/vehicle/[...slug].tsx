import requestUtils from "@/utils/requestUtils";
import { GetServerSideProps } from "next";

export default function Slug() {
    return (
        <></>
    )
}
export const getServerSideProps: GetServerSideProps = async (context) => {
    const { slug } = context.params as { slug: string[] };

    const data = await requestUtils?._getProductById(slug[0]);

    if (data?.vin) {
        return {
            redirect: {
                destination: `/${data?.makes?.toLowerCase()}/${data?.model?.toLowerCase()}/${data?.vin}`,
                statusCode: 301
            }
        }
    } else if (!data?.vin) {
        return {
            redirect: {
                destination: "/",
                statusCode: 301
            }
        }
    }
    return {
        props: {
            data: []
        }
    }

}