import Link from 'next/link';
import { blogPosts } from '.././data/blog';


export default function BlogPage() {
 return (
   <main className="container mx-auto">
       <div className="mx-auto max-w-2xl px-4 py-16 sm:px-6 sm:py-24 lg:max-w-7xl lg:px-8 h-screen">
           <h1 className="text-3xl font-bold mb-8 text-soft-brown text-red-900">Blog Posts ⊹ ﹏𓊝﹏𓂁﹏⊹ ˖</h1>
           <div className="grid gap-6">
               {blogPosts.map((post) => (
               <div key={post.id} className="border border-red-900 p-4 rounded-lg">
                   <Link href={`/blog/${post.slug}`}>
                   <h2 className="text-xl font-semibold mb-2 text-soft-brown text-red-900 hover:underline">
                       {post.title}
                   </h2>
                   </Link>
                   <p className="text-red-900 text-sm font-semibold mb-2">{post.date}</p>
                   <p className="text-red-900 text-smk font-semibold mb-2">{post.excerpt}</p>
               </div>
               ))}
           </div>
       </div>
   </main>
 );
}
