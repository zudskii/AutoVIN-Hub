import { makeModelsData } from '@/make-mode'
import React from 'react'

function MakeModelEnum() {


    return (
        <div className="container mx-auto bg-gradient-to-r from-gray-900 via-[#0f4144] to-gray-900 rounded-2xl shadow-transparent text-white">
            <div className=" shadow-lg rounded-lg p-6">
                {/* Makes Section */}
                <div>
                    <span className="text-2xl font-bold py-2">Popular Makes</span>
                    <ul className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                        {makeModelsData.map((make, index) => (
                            <li
                                key={index}

                                className={`border rounded-lg p-4 text-center  text-lg font-medium  hover:bg-blue-100 hover:text-blue-600 transition'
                                 
                                    }`}
                            >
                                <a href={`/${make?.name?.toLowerCase()}?page-1`}> {make?.name}</a>
                            </li>
                        ))}
                    </ul>
                </div>



                <div className="py-8">
                    <span className="text-2xl font-bold py-2 ">
                        Popular Models
                    </span>
                    <ul className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                        {makeModelsData.map(model => (
                            <li
                                key={model.id}
                                className="border rounded-lg p-4 text-center  text-lg font-medium  hover:bg-blue-100 hover:text-blue-600 transition"
                            >
                                <a href={`/${model?.name?.toLowerCase()}/${model?.model?.toLowerCase()}?page-1`}>  {model.name}  {model.model}</a>
                            </li>
                        ))}
                    </ul>
                </div>

            </div>
        </div>
    );
}

export default MakeModelEnum
