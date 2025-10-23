import Image from "next/image";

export default function Home() {
  return (
    <section className="flex flex-col md:flex-row items-lift justify-between px-8 md:px-20 py-35">
      <div className="md:w-1/2 space-y-4">
      <h1 className="text-5xl font-semibold text-red-600">⋆｡‧˚ʚ🍒ɞ˚‧｡⋆</h1>
      <h2 className="text-xl md:text-5xl font-bold leading-tight text-red-900">
        I am a <span className="text-red-600 font-bold">𝑬𝒎𝒃𝒓𝒊𝒂 𝑳𝒆𝒊𝒍𝒂𝒏𝒊 .𝑺.</span><br />
        <span className="text-red-900 font-bold">web|</span>
      </h2>
      <h1 className="text-xl md:text-xl font-sm leading-tight text-red-900">Lorem, ipsum dolor sit amet consectetur adipisicing elit. Officiis ullam incidunt ab fuga nisi veritatis quam qui nemo, blanditiis aliquam! Consequatur nam itaque modi tempore iure, exercitationem ex perspiciatis necessitatibus</h1>
      <button className="px-5 py-3 bg-red-900 text-white font-semibold rounded hover:bg-red-500 transition">
        contact Us
      </button>
      </div>
      <div className="md:w-1/2 flex justify-center px-10 py-2">
        <img
        src="img/bia.jpg"
        alt="bia"
        className="w-80 h-100 rounded-full object-cover border-3 border-red-900">
        </img>
      </div>
    </section>
  )
}
