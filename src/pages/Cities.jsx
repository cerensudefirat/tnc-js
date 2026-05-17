function Cities({ memories }) {
    const cityList = [...new Set(memories.map((memory) => memory.city))]

    return (
        <div className="space-y-8">
            <div>
                <p className="text-green-600 font-semibold mb-2">Şehirler</p>

                <h1 className="text-4xl font-bold text-gray-800">
                    Gezdiğin Şehirler
                </h1>

                <p className="text-gray-600 mt-3">
                    Anı eklediğin şehirleri burada görebilirsin.
                </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
                {cityList.map((city) => {
                    const cityMemories = memories.filter((memory) => memory.city === city)
                    const firstMemory = cityMemories[0]

                    return (
                        <div
                            key={city}
                            className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition"
                        >
                            <img
                                src={firstMemory.image}
                                alt={city}
                                className="h-56 w-full object-cover"
                            />

                            <div className="p-6">
                                <h3 className="text-2xl font-bold text-gray-800 mb-2">
                                    {city}
                                </h3>

                                <p className="text-gray-600 mb-4">
                                    Bu şehirde {cityMemories.length} anı kaydı var.
                                </p>

                                <span className="bg-green-100 text-green-600 text-sm px-4 py-2 rounded-full font-semibold">
                                    Gezi Arşivinde
                                </span>
                            </div>
                        </div>
                    )
                })}
            </div>
        </div>

    )
}

export default Cities