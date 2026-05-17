import { Link, useLocation } from "react-router-dom"
import { FaMapMarkedAlt } from "react-icons/fa"

function Navbar() {
    const location = useLocation()

    const navItems = [
        { path: "/", label: "Ana Sayfa" },
        { path: "/cities", label: "Şehirler" },
        { path: "/memories", label: "Anılar" },
        { path: "/add-memory", label: "Anı Ekle" },
        { path: "/about", label: "Hakkında" },
    ]

    return (
        <nav className="bg-white shadow-md border-b border-gray-200">
            <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

                <Link
                    to="/"
                    className="flex items-center gap-3 text-2xl font-bold text-green-600"
                >
                    <FaMapMarkedAlt />
                    RotaZeka Mini
                </Link>

                <div className="flex items-center gap-6">
                    {navItems.map((item) => (
                        <Link
                            key={item.path}
                            to={item.path}
                            className={`font-medium transition ${location.pathname === item.path
                                    ? "text-green-600"
                                    : "text-gray-600 hover:text-green-500"
                                }`}
                        >
                            {item.label}
                        </Link>
                    ))}
                </div>
            </div>
        </nav>
    )
}

export default Navbar