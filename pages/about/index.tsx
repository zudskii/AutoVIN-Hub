import React from 'react';
import Head from 'next/head';

const Business = () => {
    const PA = "https://allvinhistory-bucket.s3.amazonaws.com/assets/admin";

    return (
        <div className='bg-gradient-to-r from-gray-900 via-[#0f4144] to-gray-900'>
            <Head>
                <title>CheckedVin - Trusted Vehicle History Reports</title>
                <meta name="description" content="Get free access to detailed VIN codes, car history, and damage reports with CheckedVin. Trusted by tens of thousands of buyers and sellers!" />
                {/* Open Graph Meta Tags for Social Sharing (Facebook) */}
                <meta property="og:title" content="CheckedVin - Trusted Vehicle History Reports" />
                <meta property="og:description" content="Get free access to detailed VIN codes, car history, and damage reports with CheckedVin. Trusted by tens of thousands of buyers and sellers!" />
                <meta property="og:image" content={PA + "/business.jpg"} />
                <meta property="og:url" content="https://checkedvin.com/business" />
                <meta property="og:type" content="website" />
                {/* Twitter Card Meta Tags */}
                <meta name="twitter:title" content="CheckedVin - Trusted Vehicle History Reports" />
                <meta name="twitter:description" content="Get free access to detailed VIN codes, car history, and damage reports with CheckedVin. Trusted by tens of thousands of buyers and sellers!" />
                <meta name="twitter:image" content={PA + "/business.jpg"} />
                <meta name="twitter:card" content="summary_large_image" />
                {/* Favicon */}
                <link rel="icon" href="/favicon.ico" />
            </Head>

            <section className="container mx-auto shadow-lg  py-10  shadow-white px-4 md:px-10">
                <div className=" mx-auto text-center text-white">
                    <h1 className="text-4xl md:text-5xl font-bold text-gray-300 mb-6">
                        Trusted Vehicle History Reports
                    </h1>
                    <p className="text-lg md:text-xl text-gray-500 mb-10 max-w-3xl mx-auto">
                        CheckedVin provides free access to detailed VIN codes and damage reports for vehicles. Whether you're buying or selling a car, we give you full access to important data, such as odometer readings, past accidents, repairs, and more.
                    </p>

                    <p className="text-lg md:text-xl text-gray-500 mb-16 max-w-3xl mx-auto">
                        Trusted by tens of thousands of users, CheckedVin ensures that you're always equipped with reliable and comprehensive vehicle information, helping you make smarter decisions.
                    </p>

                    <h2 className="text-3xl font-semibold text-blue-600 mb-6">
                        Trusted by Thousands
                    </h2>
                    <p className="text-lg md:text-xl text-gray-500 mb-10 max-w-3xl mx-auto">
                        We’ve been providing reliable vehicle history reports for years. Our platform is known for transparency, offering users a 100% trust score and unparalleled customer service. All reports are free to access, and we’re here to support you every step of the way.
                    </p>

                    <p className="text-lg md:text-xl text-gray-500 mb-16 max-w-3xl mx-auto">
                        Our team works 24/7 to assist with any queries. If you need additional information, reach out to us directly, and we promise to get back to you within 48 hours.
                    </p>

                    <div className="mt-10">
                        <img src={PA + "/business.jpg"} alt="CheckedVin Business" className="mx-auto rounded-lg shadow-lg" />
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Business;

