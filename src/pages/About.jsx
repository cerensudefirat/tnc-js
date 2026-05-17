function About() {
    return (
        <div className="bg-white rounded-3xl shadow-md p-10">
            <p className="text-green-600 font-semibold mb-2">
                Proje Hakkında
            </p>

            <h1 className="text-4xl font-bold text-gray-800 mb-6">
                RotaZeka Mini
            </h1>

            <p className="text-gray-600 leading-8">
                RotaZeka Mini, kullanıcıların gezdikleri şehirleri, fotoğrafları,
                tarihleri ve anı metinlerini kaydedebildiği modern bir gezi anı
                planlayıcı uygulamasıdır. Projede React, React Router, Tailwind CSS,
                component yapısı, props, state yönetimi ve form işlemleri kullanılmıştır.
            </p>
        </div>
    )
}

export default About