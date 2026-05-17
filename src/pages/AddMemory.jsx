import { useEffect, useState } from "react"
import { useNavigate, useParams } from "react-router-dom"
import { emptyMemory } from "../interfaces/memoryFields"

function AddMemory({ addMemory, memories = [], updateMemory }) {
    const navigate = useNavigate()
    const { id } = useParams()

    const editingMemory = memories.find(
        (memory) => memory.id === Number(id)
    )

    const [formData, setFormData] = useState(emptyMemory)

    useEffect(() => {
        if (editingMemory) {
            setFormData(editingMemory)
        }
    }, [editingMemory])

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target

        setFormData({
            ...formData,
            [name]: type === "checkbox" ? checked : value,
        })
    }
    const handleSubmit = (e) => {
        e.preventDefault()

        if (editingMemory) {
            updateMemory(formData)
        } else {
            const newMemory = {
                ...formData,
                id: Date.now(),
                date: formData.date || "Tarih belirtilmedi",
            }

            addMemory(newMemory)
        }

        navigate("/memories")
    }

    return (
        <div className="max-w-3xl mx-auto">
            <div className="mb-10">
                <p className="text-green-600 font-semibold mb-2">
                    {editingMemory ? "Gezi Anısını Düzenle" : "Yeni Gezi Anısı"}
                </p>

                <h1 className="text-4xl font-bold text-gray-800">
                    {editingMemory ? "Anı Düzenle" : "Anı Ekle"}
                </h1>

                <p className="text-gray-600 mt-3">
                    Gezdiğin şehirleri, fotoğrafları ve unutulmaz anlarını kaydet.
                </p>
            </div>

            <div className="bg-white rounded-3xl shadow-md p-8">
                <form onSubmit={handleSubmit} className="space-y-6">
                    <input
                        type="text"
                        name="city"
                        value={formData.city}
                        onChange={handleChange}
                        placeholder="Şehir"
                        required
                        className="w-full border border-gray-300 rounded-xl px-4 py-3"
                    />

                    <input
                        type="text"
                        name="title"
                        value={formData.title}
                        onChange={handleChange}
                        placeholder="Anı Başlığı"
                        required
                        className="w-full border border-gray-300 rounded-xl px-4 py-3"
                    />

                    <textarea
                        rows="5"
                        name="description"
                        value={formData.description}
                        onChange={handleChange}
                        placeholder="Anı metni"
                        required
                        className="w-full border border-gray-300 rounded-xl px-4 py-3 resize-none"
                    ></textarea>

                    <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                            Fotoğraf Yükle
                        </label>

                        <input
                            type="file"
                            accept="image/*"
                            multiple
                            onChange={(e) => {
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

                                Promise.all(readers).then((images) => {
                                    setFormData({
                                        ...formData,
                                        images: images,
                                    })
                                })
                            }}
                            className="w-full border border-gray-300 rounded-xl px-4 py-3 bg-white"
                        />

                        {formData.images?.length > 0 && (
                            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mt-4">
                                {formData.images.map((image, index) => (
                                    <img
                                        key={index}
                                        src={image}
                                        alt={`preview-${index}`}
                                        className="h-40 w-full object-cover rounded-2xl"
                                    />
                                ))}
                            </div>
                        )}
                    </div>

                    <input
                        type="date"
                        name="date"
                        value={formData.date}
                        onChange={handleChange}
                        className="w-full border border-gray-300 rounded-xl px-4 py-3"
                    />

                    <div className="flex items-center gap-6">
                        <label className="flex items-center gap-2">
                            <input
                                type="checkbox"
                                name="favorite"
                                checked={formData.favorite}
                                onChange={handleChange}
                            />
                            <span>Favorilere Ekle</span>
                        </label>

                        <label className="flex items-center gap-2">
                            <input
                                type="checkbox"
                                name="visited"
                                checked={formData.visited}
                                onChange={handleChange}
                            />
                            <span>Gezildi</span>
                        </label>
                    </div>

                    <button
                        type="submit"
                        className="w-full bg-green-600 hover:bg-green-700 transition text-white py-4 rounded-xl font-semibold text-lg"
                    >
                        {editingMemory ? "Anıyı Güncelle" : "Anıyı Kaydet"}
                    </button>
                </form>
            </div>
        </div>
    )
}

export default AddMemory