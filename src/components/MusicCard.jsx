{songs.map((song) => (

  <div
    key={song.trackId}
    className="bg-white rounded-2xl shadow-md overflow-hidden hover:scale-105 transition duration-300"
  >

    <img
      src={song.artworkUrl100}
      alt={song.trackName}
      className="w-full h-64 object-cover"
    />

    <div className="p-4">

      <h2 className="font-bold text-lg mb-1 line-clamp-2">
        {song.trackName}
      </h2>

      <p className="text-gray-500 mb-3">
        {song.artistName}
      </p>

    </div>

  </div>

))}