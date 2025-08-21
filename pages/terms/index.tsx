import React from 'react';


const Terms = () => {
    return (
        <div className="container mx-auto p-8">
            <div className="mb-8">
                <h1 className="text-4xl font-bold mb-4 text-indigo-700">Terms & Conditions</h1>
                <h2 className="text-2xl font-semibold mb-4">Explanation of Terms</h2>

                <span className="text-lg">
                    <span><strong>CheckedVin</strong> - is a privately owned company that operates globally under the legal name CheckedVin Ltd. CheckedVin is the official name of the legal entity and has the website with the same name: checkedvin.com.</span>
                    <span><strong>Vehicle / Car</strong> - Motor vehicle with its unique VIN code, details, and vehicle information described on the CheckedVin website.</span>
                    <span><strong>Terms and Conditions</strong> - Terms and conditions are outlined in the current document.</span>
                    <span><strong>Website</strong> - Internet platform owned by CheckedVin at is managed by a specific set of rules outlined in the Terms and Conditions and is utilized for digital services.</span>
                    <span><strong>Services</strong> - Services provided by CheckedVin at https://checkedvin.com, as stated in this document, are known as electronic services.</span>
                    <span><strong>User</strong> - any tangible being utilizing the facilities of CheckedVin via the website and in compliance with the terms of the present document.</span>
                    <span><strong>Customer</strong> - any organization or a person utilizing paid services (like VIN removal services).</span>
                </span>
            </div>

            <div className="mb-8">
                <h2 className="text-xl font-bold mb-4">GENERAL REGULATIONS</h2>
                <ul className="list-disc list-inside mb-4">
                    <li>The Terms and Conditions (this document) details the rights and responsibilities of users, customers, and website owners, available digitally on CheckedVin’s official website: https://checkedvin.com.</li>
                </ul>
                <span>
                    Before using the Website, the User must read and agree to the Terms and Conditions.
                    The CheckedVin website, located at https://checkedvin.com, caters to all individuals interested in the services provided by CheckedVin.
                </span>
            </div>

            <div className="mb-8">
                <h2 className="text-xl font-bold mb-4">Electronic Services Provided on the Site</h2>
                <span>CheckedVin provides services on its official website that include:</span>
                <ul className="list-disc list-inside mb-4">
                    <li>Accessing specific data and details about vehicles</li>
                    <li>Obtaining the VIN code and visual data of the vehicles</li>
                    <li>Giving Users the ability to ask for VIN information to be deleted.</li>
                    <li>Providing Users with the ability to ask for updates to any information pertaining to particular Vehicles.</li>
                </ul>
                <span>There is no need for a separate agreement to perform the services mentioned by the Users or other parties involved.</span>
            </div>

            <div className="mb-8">
                <h2 className="text-xl font-bold mb-4">Vehicle</h2>
                <span>
                    CheckedVin does not guarantee the accuracy of vehicle information on the website,
                    as it relies on official sources for data updates and verification,
                    specifically disclaiming responsibility for any inaccuracies.
                </span>
                <ul className="list-disc list-inside mb-4">
                    <li>Incorrect odometer reading for a particular vehicle</li>
                    <li>Vehicle's technical state.</li>
                    <li>The present look of the vehicle</li>
                    <li>Vehicle ownership details</li>
                    <li>Vehicle pricing details</li>
                </ul>
            </div>

            <div className="mb-8">
                <h2 className="text-xl font-bold mb-4">Service Terms and Conditions</h2>
                <span>
                    Services are available to any User who is interested and are provided at no cost (excluding the VIN removal service).
                    Users must fulfill certain technical requirements on the CheckedVin website in order to access services.
                </span>
                <span>
                    The user needs to possess an electronic device which enables:
                    <ul className="list-disc list-inside ml-4">
                        <li>Internet accessibility</li>
                        <li>Exploring various online sources</li>
                        <li>Correspondence via email</li>
                    </ul>
                </span>
            </div>
        </div>
    );
};

export default Terms;
