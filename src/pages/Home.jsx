import { Link } from "react-router-dom"
import MemoryCard from "../components/MemoryCard"

import istanbulImg from "../assets/images/istanbul.webp"
import kapadokyaImg from "../assets/images/kapadokya.jpg"
import antalyaImg from "../assets/images/antalya.jpg"

function Home({ memories, deleteMemory, toggleFavorite }) {
    const totalCities = new Set(memories.map((memory) => memory.city)).size
    const totalMemories = memories.length
    const favoriteCount = memories.filter((memory) => memory.favorite).length

    const latestMemories = [...memories]
        .sort((a, b) => b.id - a.id)
        .slice(0, 3)

    const featuredCities = [
        {
            name: "İstanbul",
            description: "Tarihi sokakları, Boğaz manzarası ve kültürel zenginliğiyle unutulmaz bir şehir.",
            image: istanbulImg,
        },
        {
            name: "Kapadokya",
            description: "Peri bacaları, balon turları ve eşsiz vadileriyle büyüleyici bir rota.",
            image: kapadokyaImg,
        },
        {
            name: "Antalya",
            description: "Denizi, tarihi dokusu ve doğal güzellikleriyle keyifli bir gezi noktası.",
            image: antalyaImg,
        },
    ]

    return (
        <div className="space-y-16">
            <section className="bg-white rounded-3xl shadow-lg overflow-hidden">
                <div className="grid md:grid-cols-2 items-center">
                    <div className="p-10 md:p-16">
                        <p className="text-green-600 font-semibold mb-4">
                            Dijital Gezi Günlüğü
                        </p>

                        <h1 className="text-5xl font-bold leading-tight text-gray-800 mb-6">
                            Gezdiğin şehirleri
                            <span className="text-green-600"> anıya dönüştür.</span>
                        </h1>

                        <p className="text-gray-600 text-lg mb-8">
                            Şehirlerini kaydet, fotoğraflar ekle, anılarını yaz,
                            favorilerini işaretle ve kendi dijital seyahat arşivini oluştur.
                        </p>

                        <div className="flex gap-4">
                            <Link
                                to="/memories"
                                className="bg-green-600 hover:bg-green-700 transition text-white px-6 py-3 rounded-xl font-semibold"
                            >
                                Keşfet
                            </Link>

                            <Link
                                to="/add-memory"
                                className="border border-gray-300 hover:bg-gray-100 transition px-6 py-3 rounded-xl font-semibold"
                            >
                                Anı Ekle
                            </Link>
                        </div>
                    </div>

                    <div className="h-[500px]">
                        <img
                            src={istanbulImg}
                            alt="İstanbul"
                            className="w-full h-full object-cover"
                        />
                    </div>
                </div>
            </section>

            <section>
                <div className="mb-6">
                    <p className="text-green-600 font-semibold mb-2">
                        Öne Çıkan Rotalar
                    </p>

                    <h2 className="text-3xl font-bold text-gray-800">
                        Keşfetmek İsteyebileceğin Şehirler
                    </h2>
                </div>

                <div className="grid md:grid-cols-3 gap-6">
                    {featuredCities.map((city) => (
                        <div
                            key={city.name}
                            className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition"
                        >
                            <img
                                src={city.image}
                                alt={city.name}
                                className="h-56 w-full object-cover"
                            />

                            <div className="p-6">
                                <h3 className="text-2xl font-bold text-gray-800 mb-3">
                                    {city.name}
                                </h3>

                                <p className="text-gray-600 leading-7">
                                    {city.description}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            <section className="grid md:grid-cols-3 gap-6">
                <div className="bg-white rounded-2xl p-8 shadow-md">
                    <h3 className="text-gray-500 mb-2">Toplam Şehir</h3>
                    <p className="text-4xl font-bold text-green-600">
                        {totalCities}
                    </p>
                </div>

                <div className="bg-white rounded-2xl p-8 shadow-md">
                    <h3 className="text-gray-500 mb-2">Gezi Anısı</h3>
                    <p className="text-4xl font-bold text-green-600">
                        {totalMemories}
                    </p>
                </div>

                <div className="bg-white rounded-2xl p-8 shadow-md">
                    <h3 className="text-gray-500 mb-2">Favori Yer</h3>
                    <p className="text-4xl font-bold text-green-600">
                        {favoriteCount}
                    </p>
                </div>
            </section>

            <section>
                <div className="flex items-center justify-between mb-6">
                    <h2 className="text-3xl font-bold text-gray-800">
                        Son Eklenen Anılar
                    </h2>

                    <Link
                        to="/memories"
                        className="text-green-600 font-semibold hover:text-green-700"
                    >
                        Tümünü Gör
                    </Link>
                </div>

                {latestMemories.length > 0 ? (
                    <div className="grid md:grid-cols-3 gap-6">
                        {latestMemories.map((memory) => (
                            <MemoryCard
                                key={memory.id}
                                memory={memory}
                                deleteMemory={deleteMemory}
                                toggleFavorite={toggleFavorite}
                            />
                        ))}
                    </div>
                ) : (
                    <div className="bg-white rounded-2xl p-10 text-center shadow-md">
                        <h3 className="text-2xl font-bold text-gray-800 mb-3">
                            Henüz anı eklenmedi
                        </h3>

                        <p className="text-gray-600 mb-6">
                            İlk gezi anını ekleyerek dijital seyahat arşivini oluşturmaya başlayabilirsin.
                        </p>

                        <Link
                            to="/add-memory"
                            className="inline-block bg-green-600 hover:bg-green-700 transition text-white px-6 py-3 rounded-xl font-semibold"
                        >
                            İlk Anını Ekle
                        </Link>
                    </div>
                )}
            </section>
        </div>
    )
}

export default Home