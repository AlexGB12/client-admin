export const FieldsForm = ({ onSubmit }) => {
    return (
        <form className="space-y-5" onSubmit={onSubmit}>
            {/* Nombre de la Cancha */}
            <div>
                <label className="block text-sm font-medium text-gray-800 mb-1.5">
                    Nombre de la cancha
                </label>
                <input
                    className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                    type="text"
                    placeholder="Ej:Cancha N° 5"
                />
            </div>

            {/* Tipo de Cancha */}
            <div>
                <label className="block text-sm font-medium text-gray-800 mb-1.5">
                    Tipo de superficie
                </label>
                <select className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none bg-white">
                    <option value="">Selecciona uno</option>
                    <option value="futbol-7">Fútbol 7 (Sintético)</option>
                    <option value="futbol-11">Fútbol 11 (Césped)</option>
                    <option value="futsal">Futsal (Parqué/Cemento)</option>
                    <option value="padel">Pádel</option>s
                </select>
            </div>

            {/* Precio */}
            <div>
                <label className="block text-sm font-medium text-gray-800 mb-1.5">
                    Precio por hora
                </label>
                <input
                    className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                    type="number"
                    placeholder="$ 0.00"
                />
            </div>


            {/* Horario */}
            <div>
                <label className="block text-sm font-medium text-gray-800 mb-1.5">
                    Horario
                </label>
                <input
                    className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                    type="time"
                    placeholder="Ej: 8:00 AM - 6:00 PM"
                />
            </div>

            {/* Botón de Acción */}
            <button
                type="submit"
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2.5 px-4 rounded-lg transition-colors duration-200 text-sm"
            >
                Registrar Cancha
            </button>

            <div className="text-center text-sm">
                <button
                    type="button"
                    className="text-blue-600 hover:underline"
                >
                    x
                </button>
            </div>
        </form>
    );
}