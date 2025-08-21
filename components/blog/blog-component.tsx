import { blogs } from '@/pages/blog'
import React from 'react'

function BlogComponents() {


    return (
        <div className='container mx-auto rounded-2xl  p-8 bg-gradient-to-r from-gray-900 via-[#0f4144] to-gray-900 text-white'>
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
    )
}

export default BlogComponents
