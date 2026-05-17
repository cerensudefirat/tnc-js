import { FaTrash, FaHeart, FaEdit } from "react-icons/fa"
import { Link } from "react-router-dom"

function MemoryCard({ memory, deleteMemory, toggleFavorite }) {
    return (
        <div className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition">
            <img
                src={memory.images?.[0] || memory.image}
                alt={memory.city}
                className="h-56 w-full object-cover"
            />

            <div className="p-5">
                <div className="flex items-center justify-between mb-3">
                    <h3 className="text-xl font-bold">
                        {memory.city}
                    </h3>

                    <button
                        onClick={() => toggleFavorite(memory.id)}
                        className={`text-2xl transition ${memory.favorite ? "text-red-500" : "text-gray-300"
                            }`}
                    >
                        <FaHeart />
                    </button>
                </div>

                <h4 className="font-semibold text-gray-700 mb-2">
                    {memory.title}
                </h4>

                <p className="text-gray-600 text-sm mb-4">
                    {memory.description}
                </p>

                <div className="flex items-center justify-between">
                    <span className="text-sm text-green-600 font-semibold">
                        {memory.date}
                    </span>

                    {memory.visited ? (
                        <span className="bg-green-100 text-green-600 text-xs px-3 py-1 rounded-full">
                            Gezildi
                        </span>
                    ) : (
                        <span className="bg-gray-200 text-gray-600 text-xs px-3 py-1 rounded-full">
                            Planlandı
                        </span>
                    )}
                </div>

                <Link
                    to={`/edit-memory/${memory.id}`}
                    className="mt-2 w-full bg-blue-500 hover:bg-blue-600 transition text-white py-3 rounded-xl flex items-center justify-center gap-2"
                >
                    <FaEdit />
                    Anıyı Düzenle
                </Link>
                <Link
                    to={`/memory/${memory.id}`}
                    className="mt-5 w-full bg-green-600 hover:bg-green-700 transition text-white py-3 rounded-xl flex items-center justify-center gap-2"
                >
                    Detaya Git
                </Link>

                <button
                    onClick={() => deleteMemory(memory.id)}
                    className="mt-5 w-full bg-red-500 hover:bg-red-600 transition text-white py-3 rounded-xl flex items-center justify-center gap-2"
                >
                    <FaTrash />
                    Anıyı Sil
                </button>

            </div>
        </div>
    )
}

export default MemoryCard