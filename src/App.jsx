import { useEffect, useState } from 'react'
import axios from 'axios'

function App() {

  const [songs, setSongs] = useState([])
  const [search, setSearch] = useState('Chris Brown')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const fetchSongs = async () => {

    setLoading(true)

    try {

      setError(null)

      const response = await axios.get(
        `https://itunes.apple.com/search?term=${search}&limit=20`
      )

      setSongs(response.data.results)

    } catch (error) {

      setError('Gagal mengambil data')

      console.log(error)

    } finally {

      setLoading(false)

    }
  }

  useEffect(() => {
    fetchSongs()
  }, [])

  if (error) {
    return (
      <h2 className="text-center text-red-500 text-2xl mt-10">
        {error}
      </h2>
    )
  }

  return (

    <div className="min-h-screen bg-gray-100">

      {/* HEADER */}
      <div className="bg-gradient-to-r from-pink-500 to-red-500 text-white py-10 shadow-lg">

        <h1 className="text-5xl font-bold text-center mb-3">
          🎵 Music Dashboard PjBL
        </h1>

        <p className="text-center text-lg">
          Integrasi API Musik menggunakan React + Axios + Tailwind CSS
        </p>

      </div>

      {/* SEARCH */}
      <div className="max-w-6xl mx-auto p-5">

        <div className="bg-white rounded-2xl shadow-md p-5 flex flex-col md:flex-row gap-4 mb-8">

          <input
            type="text"
            placeholder="Cari lagu atau artist..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="flex-1 border border-gray-300 p-4 rounded-xl outline-none focus:ring-2 focus:ring-pink-400"
          />

          <button
            onClick={fetchSongs}
            className="bg-pink-500 hover:bg-pink-600 text-white px-8 py-4 rounded-xl font-semibold transition"
          >
            Cari
          </button>

        </div>

        {/* INFO */}
        <p className="text-gray-600 mb-6">
          Menampilkan {songs.length} lagu
        </p>

        {/* LOADING */}
        {loading ? (

          <div className="flex justify-center items-center py-20">

            <div className="w-14 h-14 border-4 border-pink-500 border-t-transparent rounded-full animate-spin"></div>

          </div>

        ) : (

          /* CARD GRID */
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">

            {songs.map((song) => (

              <div
                key={song.trackId}
                className="bg-white rounded-2xl shadow-md overflow-hidden hover:scale-105 transition duration-300"
              >

                {/* IMAGE */}
                <img
                  src={song.artworkUrl100}
                  alt={song.trackName}
                  className="w-full h-64 object-cover"
                />

                {/* CONTENT */}
                <div className="p-4">

                  <h2 className="font-bold text-lg mb-1 line-clamp-2">
                    {song.trackName}
                  </h2>

                  <p className="text-gray-500 mb-3">
                    {song.artistName}
                  </p>

                  {/* GENRE */}
                  <span className="inline-block bg-pink-100 text-pink-600 text-sm px-3 py-1 rounded-full mb-4">
                    {song.primaryGenreName}
                  </span>

                  {/* AUDIO */}
                  <audio
                    controls
                    className="w-full"
                  >
                    <source src={song.previewUrl} />
                  </audio>

                </div>

              </div>

            ))}

          </div>

        )}

      </div>

      {/* FOOTER */}
      <footer className="text-center text-gray-500 py-10">

        Music Dashboard PjBL © 2026

      </footer>

    </div>
  )
}

export default App