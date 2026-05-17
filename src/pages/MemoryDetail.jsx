import { useState } from "react"
import { useParams, Link } from "react-router-dom"

function MemoryDetail({ memories, updateMemory }) {
    const { id } = useParams()
    const [currentPage, setCurrentPage] = useState(1)

    const memory = memories.find((item) => item.id === Number(id))

    if (!memory) {
        return (
            <div className="bg-white rounded-3xl shadow-md p-10">
                <h1 className="text-3xl font-bold text-gray-800 mb-4">
                    Anı bulunamadı
                </h1>

                <Link to="/memories" className="text-green-600 font-semibold">
                    Anılara geri dön
                </Link>
            </div>
        )
    }

    const images =
        memory.images?.length > 0
            ? memory.images
            : memory.image
                ? [memory.image]
                : []

    const imagesPerPage = 15
    const totalPages = Math.ceil(images.length / imagesPerPage)
    const startIndex = (currentPage - 1) * imagesPerPage
    const paginatedImages = images.slice(startIndex, startIndex + imagesPerPage)

    const handleAddImages = (e) => {
        const files = Array.from(e.target.files)

        const readers = files.map((file) => {
            return new Promise((resolve) => {
                const reader = new FileReader()

                reader.onloadend = () => {
                    resolve(reader.result)
                }

                reader.readAsDataURL(file)
            })
        })

        Promise.all(readers).then((newImages) => {
            const updatedMemory = {
                ...memory,
                images: [...images, ...newImages],
            }

            updateMemory(updatedMemory)
            setCurrentPage(Math.ceil(updatedMemory.images.length / imagesPerPage))
        })
    }

    return (
        <div className="space-y-8">
            <Link to="/memories" className="text-green-600 font-semibold">
                ← Anılara Geri Dön
            </Link>

            <div className="bg-white rounded-3xl shadow-md p-8">
                <p className="text-green-600 font-semibold mb-2">
                    {memory.city}
                </p>

                <h1 className="text-4xl font-bold text-gray-800 mb-4">
                    {memory.title}
                </h1>

                <p className="text-gray-500 mb-6">
                    {memory.date}
                </p>

                <p className="text-gray-700 leading-8 text-lg mb-6">
                    {memory.description}
                </p>

                <span className="bg-green-100 text-green-600 px-4 py-2 rounded-full">
                    {memory.visited ? "Gezildi" : "Planlandı"}
                </span>
            </div>

            <div className="bg-white rounded-3xl shadow-md p-8">
                <div className="flex items-center justify-between gap-4 mb-6">
                    <div>
                        <h2 className="text-3xl font-bold text-gray-800">
                            Fotoğraf Galerisi
                        </h2>

                        <p className="text-gray-500 mt-2">
                            Toplam {images.length} fotoğraf
                        </p>
                    </div>

                    <label className="bg-green-600 hover:bg-green-700 transition text-white px-5 py-3 rounded-xl font-semibold cursor-pointer">
                        Resim Ekle
                        <input
                            type="file"
                            accept="image/*"
                            multiple
                            onChange={handleAddImages}
                            className="hidden"
                        />
                    </label>
                </div>

                {images.length > 0 ? (
                    <>
                        <div className="grid md:grid-cols-3 gap-6">
                            {paginatedImages.map((image, index) => (
                                <img
                                    key={index}
                                    src={image}
                                    alt={`memory-${index}`}
                                    className="h-64 w-full object-cover rounded-2xl shadow-md"
                                />
                            ))}
                        </div>

                        {totalPages > 1 && (
                            <div className="flex items-center justify-center gap-3 mt-8">
                                {Array.from({ length: totalPages }, (_, index) => (
                                    <button
                                        key={index}
                                        onClick={() => setCurrentPage(index + 1)}
                                        className={`px-4 py-2 rounded-xl font-semibold transition ${currentPage === index + 1
                                                ? "bg-green-600 text-white"
                                                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                                            }`}
                                    >
                                        {index + 1}
                                    </button>
                                ))}
                            </div>
                        )}
                    </>
                ) : (
                    <p className="text-gray-500">
                        Henüz fotoğraf eklenmemiş.
                    </p>
                )}
            </div>
        </div>
    )
}

export default MemoryDetail