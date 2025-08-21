import { BlogType } from "@/types/types";
import React from "react";

export const blogs : BlogType[] = [
    {
        id: 1,
        title: "Understanding Car Damage: Primary, Secondary, and Start Codes",
        content: `When considering a car purchase, especially at an auction, understanding the damage information is crucial. Cars typically list Primary Damage and Secondary Damage, which highlight the key areas impacted. These codes give a quick snapshot of the car's condition:
    - Primary Damage often refers to the main issue. For example, damage to the front bumper or engine compartment.
    - Secondary Damage provides additional context, such as scratches or minor frame bends.
    Another critical detail is the Start Code, which indicates whether the car can start normally or has a specific issue (e.g., electrical or mechanical). A car labeled as "Starts with Jump" might only need a new battery, while "Non-Starter" could point to more complex repairs.
    Additionally, check the Key Type (e.g., FOB or SmartKey). Cars without keys may incur extra costs to replace.`
    },
    {
        id: 2,
        title: "Dive into Car Features: Specifications You Need to Know",
        content: `Understanding a car's performance begins with its engine. For instance:
    - Engine Type: Highlights the vehicle's horsepower and efficiency.
    - Fuel Type: Is it powered by gas, diesel, or even electric? This affects long-term costs.
    - Cylinders: Higher cylinders often indicate more power but may sacrifice fuel efficiency.
    The Transmission Type, whether automatic or manual, directly impacts the driving experience. Modern cars often come equipped with automatic transmissions for convenience, but enthusiasts might still prefer the engagement of a manual.
    The Body Style gives insights into the car's functionality and design, whether it’s a sedan, SUV, or a sleek coupe. Paired with the Drive Type (FWD, RWD, AWD), these details indicate how the car performs in various conditions—especially on tricky terrains.`

    },
    {
        id: 3,
        title: "Auction Insights: What to Look for When Bidding",
        content: `Every auction car is identified by a Lot Number. It's essential for tracking a car’s details and bidding status. Before attending an auction, take note of the Auction Date—this is your opportunity to secure a deal.

    The Loss Type offers a glimpse into why the car is being sold. It could range from collision damage to flood loss. Verify the Sale Document, as this serves as proof of the car's legitimacy. Look for terms like "Clean Title" or "Salvage Title" for an understanding of what you'll be working with.

    Finally, consider the Seller and Location. A seller with a solid reputation or a nearby car location can simplify the purchase process and reduce logistical costs.`
    },
    {
        id: 4,
        title: "Understanding Primary and Secondary Damage in Cars",

        content: `
  Car damage reports often include primary and secondary damage.
  - **Primary Damage** indicates the most significant issue, such as a front-end collision.
  - **Secondary Damage** provides additional context, like a cracked windshield caused by the same accident.
  This classification helps insurers and buyers understand the car's condition.`,
        author: "CarExpert",
        date: "2024-12-01",
    },
    {
        id: 5,
        title: "What You Need to Know About Engine Types and Fuel Efficiency",
        content: `
  Engine and fuel types play a significant role in car performance:
  - **Engine Types**: Inline, V-shaped, and electric motors each have unique benefits.
  - **Fuel Efficiency**: Diesel engines typically offer better mileage, but EVs are the most eco-friendly.
  Understanding these basics can help buyers make informed decisions.`,
        author: "AutoGuru",
        date: "2024-12-03",
    },
];

const BlogPage = () => {
    return (
        <div className="bg-gradient-to-r from-[#0f5156] via-[#0f4144]  to-gray-900   p-10">
            <div className="container mx-auto px-4 bg-gradient-to-r from-gray-900 via-[#0f4144] to-gray-900 p-2 m-3 rounded-2xl">
                <h1 className="text-4xl font-bold text-center text-gray-800 mb-10">
                    Car Details Blog
                </h1>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {blogs.map((blog, index) => (
                        <div
                            key={index}
                            className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition duration-300"
                        >
                            <div className="p-6">
                                <a href={`/blog/${blog.title?.replaceAll(" ", "-")}`} className="text-2xl font-semibold text-gray-800 mb-4">
                                    {blog.title}
                                </a>
                                <p className="text-gray-600 text-sm leading-relaxed mb-4">
                                    {blog?.content?.slice(0, 200)}... {/* Display first 200 characters */}
                                </p>

                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default BlogPage;