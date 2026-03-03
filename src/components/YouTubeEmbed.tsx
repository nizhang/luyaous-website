'use client'

// YouTubeEmbed — lazy facade pattern
// Shows a clickable thumbnail; only loads the iframe on click.
// This avoids loading heavy YouTube scripts until the user actually wants to play.

import { useState } from 'react'

interface Props {
  videoId: string
  title:   string
}

export default function YouTubeEmbed({ videoId, title }: Props) {
  const [loaded, setLoaded] = useState(false)

  if (loaded) {
    return (
      <iframe
        src={`https://www.youtube.com/embed/${videoId}?autoplay=1`}
        title={title}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
        className="w-full aspect-video rounded-xl"
      />
    )
  }

  return (
    <button
      onClick={() => setLoaded(true)}
      className="relative w-full aspect-video group cursor-pointer rounded-xl overflow-hidden"
      aria-label={`Play: ${title}`}
    >
      {/* Thumbnail */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={`https://img.youtube.com/vi/${videoId}/maxresdefault.jpg`}
        alt={title}
        className="w-full h-full object-cover"
      />

      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/40 group-hover:bg-black/25 transition-colors duration-200" />

      {/* Play button */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="w-16 h-16 rounded-full bg-red-600 group-hover:bg-red-500 flex items-center justify-center group-hover:scale-110 transition-all duration-200 shadow-xl">
          <svg className="w-6 h-6 text-white ml-1" fill="currentColor" viewBox="0 0 24 24">
            <path d="M8 5v14l11-7z" />
          </svg>
        </div>
      </div>

      {/* Title bar at bottom */}
      <div className="absolute bottom-0 left-0 right-0 px-4 py-3 bg-gradient-to-t from-black/70 to-transparent">
        <p className="text-white text-sm font-medium text-left line-clamp-2">{title}</p>
      </div>
    </button>
  )
}
