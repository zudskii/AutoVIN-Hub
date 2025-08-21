import React from 'react';
import Head from 'next/head';

const Contact = () => {
  const PA = "https://allvinhistory-bucket.s3.amazonaws.com/assets/admin";

  return (
    <>
      <Head>
        <title>Contact Us | CheckedVin</title>
        <meta name="description" content="Get in touch with CheckedVin for all your vehicle history needs. We're here to assist you with any queries you have." />
        <meta property="og:title" content="Contact Us | CheckedVin" />
        <meta property="og:description" content="Reach out to CheckedVin for detailed vehicle history reports and customer support." />
        <meta property="og:image" content={`${PA}/contact.jpg`} />
        <meta property="og:url" content="https://www.checkedvin.com/contact" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Contact Us | CheckedVin" />
        <meta name="twitter:description" content="We provide the best vehicle history services. Contact us now!" />
        <meta name="twitter:image" content={`${PA}/contact.jpg`} />
        <link rel="icon" type="images/x-icon" href="https://vinhistory.s3.amazonaws.com/public/admin/checkedvinweb1-2.png" />
      </Head>

      <div className="overflow-hidden">
        {/* Hero Section */}
        <div className="relative h-[400px] flex items-center justify-center bg-black">
          <img
            src={`${PA}/contact.jpg`}
            alt="Contact"
            className="absolute inset-0 h-full w-full object-cover opacity-70"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/40 to-black/80"></div>
          <div className="relative z-10 text-center">
            <h1 className="text-5xl md:text-6xl font-bold text-white drop-shadow-lg">Contact Us</h1>
            <p className="mt-4 text-lg md:text-xl text-gray-300">We’re here to help with your vehicle history needs</p>
          </div>
        </div>

        {/* Contact Information Section */}
        <div className="container mx-auto py-12 px-6">
          <div className="flex flex-col lg:flex-row gap-12">
            {/* Contact Info */}
            <div className="flex-1 bg-white shadow-lg rounded-lg p-8">
              <h2 className="text-3xl font-bold text-gray-800 border-b-2 pb-4 mb-6 border-gold-500">Contact Info</h2>
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <span className="text-gray-600 font-semibold">Email:</span>
                  <span className="text-gray-700">checkedvin@gmail.com</span>
                </div>
                <div className="flex items-center gap-4">
                  <span className="text-gray-600 font-semibold">Address:</span>
                  <span className="text-gray-700">11910 Parklawn Dr, North Bethesda, MD 20852</span>
                </div>
                <div className="flex items-center gap-4">
                  <span className="text-gray-600 font-semibold">Name:</span>
                  <span className="text-gray-700">Heritage Park Business Center</span>
                </div>
              </div>
            </div>

            {/* Google Map */}
            <div className="flex-1 bg-white shadow-lg rounded-lg overflow-hidden">
              <iframe
                title="Google Map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3105.504376291693!2d-77.11975532424027!3d39.05454397954669!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89b7c822b4a3e5a9%3A0x76e6d0874e730d06!2s11910%20Parklawn%20Dr%2C%20North%20Bethesda%2C%20MD%2020852%2C%20USA!5e0!3m2!1sen!2sin!4v1699263203789!5m2!1sen!2sin"
                className="w-full h-[400px] border-0"
                allowFullScreen
                loading="lazy"
              ></iframe>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Contact;
