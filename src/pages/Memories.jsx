import { Link } from "react-router-dom"
import MemoryCard from "../components/MemoryCard"

function Memories({ memories, deleteMemory, toggleFavorite }) {
    return (
        <div className="space-y-8">
            <div className="flex items-start justify-between gap-4">
                <div>
                    <p className="text-green-600 font-semibold mb-2">
                        Gezi Arşivi
                    </p>

                    <h1 className="text-4xl font-bold text-gray-800">
                        Tüm Gezi Anıları
                    </h1>

                    <p className="text-gray-600 mt-3">
                        Gezdiğin şehirleri, favori yerlerini ve anılarını burada listeleyebilirsin.
                    </p>
                </div>

                <Link
                    to="/add-memory"
                    className="bg-green-600 hover:bg-green-700 transition text-white px-5 py-3 rounded-xl font-semibold"
                >
                    Anı Ekle
                </Link>
            </div>

            {memories.length > 0 ? (
                <div className="grid md:grid-cols-3 gap-6">
                    {memories.map((memory) => (
                        <MemoryCard
                            key={memory.id}
                            memory={memory}
                            deleteMemory={deleteMemory}
                            toggleFavorite={toggleFavorite}
                        />
                    ))}
                </div>
            ) : (
                <div className="bg-white rounded-3xl shadow-md p-10 text-center">
                    <h2 className="text-2xl font-bold text-gray-800 mb-3">
                        Henüz anı eklenmedi
                    </h2>

                    <p className="text-gray-600 mb-6">
                        İlk gezi anını ekleyerek arşivini oluşturmaya başlayabilirsin.
                    </p>

                    <Link
                        to="/add-memory"
                        className="inline-block bg-green-600 hover:bg-green-700 transition text-white px-6 py-3 rounded-xl font-semibold"
                    >
                        İlk Anını Ekle
                    </Link>
                </div>
            )}
        </div>
    )
}

export default Memories