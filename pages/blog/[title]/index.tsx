import { BlogType } from "@/types/types";
import { GetServerSideProps } from "next";
import { blogs } from "..";

const SingleBlog = ({ title }: { title: string }) => {

    const blog: BlogType | undefined = blogs?.find((blog) => blog?.title === title?.replace(/-/g, " "));

    if (!blog) {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center text-center">
                <span className="text-3xl font-bold text-red-600">404 - Blog Not Found</span>
                <p className="mt-4 text-gray-700">The blog you are looking for does not exist.</p>
                <a
                    href="/blog"
                    className="mt-6 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
                >
                    Back to Blogs
                </a>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gradient-to-r from-[#0f5156] via-[#0f4144]  to-gray-900 py-12">
            <div className="container mx-auto bg-gradient-to-r from-gray-900 via-[#0f4144] to-gray-900  text-white shadow-xl rounded-lg overflow-hidden">
                {/* Blog Header Image */}
                {blog?.image && (
                    <div className="h-96 relative">
                        <img
                            src={blog.image}
                            alt={blog.title}
                            className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-black bg-opacity-30 flex items-center justify-center">
                            <h1 className="text-5xl text-white font-bold text-center px-4">
                                {blog.title}
                            </h1>
                        </div>
                    </div>
                )}

                {/* Blog Content */}
                <div className="p-8 lg:p-16 text-white">
                    <h1 className="text-5xl  font-bold text-center px-4">
                        {blog.title}
                    </h1>
                    {/* Blog Author and Date */}
                    <div className="flex justify-between items-center mb-8">
                        <p className=" text-lg">
                            By <span className="font-semibold">{blog.author}</span>
                        </p>
                        <p className=" text-lg">{blog.date}</p>
                    </div>

                    {/* Blog Text Content */}
                    <div className="text-lg leading-relaxed text-gray-800 space-y-6">
                        {blog?.content?.split("\n").map((paragraph, index) => (
                            <p key={index} className="indent-8 text-white">
                                {paragraph}
                            </p>
                        ))}
                    </div>

                    {/* Back to Blogs Button */}
                    <div className="mt-12 flex justify-center">
                        <a
                            href="/blog"
                            className="px-8 py-4 bg-blue-600 text-white text-lg rounded-lg hover:bg-blue-700 transition shadow-md"
                        >
                            Back to Blogs
                        </a>
                    </div>
                </div>
            </div>
        </div>

    );
};

export default SingleBlog;
export const getServerSideProps: GetServerSideProps = async (context) => {
    const { title } = context.query as { title: string };
    return {
        props: {
            title: title?.replace(/-/g, " ") || "",
        },
    };
}