import { useRef, useState } from 'react'
import type { Project } from '../data/portfolio'
import ProjectMockup from './ProjectMockup'

/**
 * Project preview: shows a static screenshot centered in the frame and plays a
 * short demo video on hover. Both image and video are centered and fully
 * contained (no crop). Falls back to the CSS mockup when no media is supplied
 * or the image fails to load.
 */
export default function ProjectPreview({ project }: { project: Project }) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [playing, setPlaying] = useState(false)
  const [imgFailed, setImgFailed] = useState(false)

  // No screenshot (or it failed to load) -> keep the generated mockup.
  if (!project.image || imgFailed) {
    return <ProjectMockup accent="#ffffff" />
  }

  const handleEnter = () => {
    const video = videoRef.current
    if (!video) return
    setPlaying(true)
    video.currentTime = 0
    void video.play().catch(() => setPlaying(false))
  }

  const handleLeave = () => {
    const video = videoRef.current
    setPlaying(false)
    if (video) video.pause()
  }

  return (
    <div
      className="absolute inset-0 flex h-full w-full items-center justify-center bg-black"
      onMouseEnter={project.video ? handleEnter : undefined}
      onMouseLeave={project.video ? handleLeave : undefined}
    >
      <img
        src={project.image}
        alt={`${project.name} screenshot`}
        loading="lazy"
        onError={() => setImgFailed(true)}
        className={`absolute inset-0 m-auto h-full w-full object-contain object-center transition-opacity duration-500 ${
          playing ? 'opacity-0' : 'opacity-100'
        }`}
      />

      {project.video && (
        <video
          ref={videoRef}
          src={project.video}
          muted
          loop
          playsInline
          preload="none"
          className={`absolute inset-0 m-auto h-full w-full object-contain object-center transition-opacity duration-500 ${
            playing ? 'opacity-100' : 'opacity-0'
          }`}
        />
      )}
    </div>
  )
}
