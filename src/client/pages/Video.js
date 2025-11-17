"use client"
import React, { useState } from "react"



export default function UploadPage() {
  const [video, setVideo] = useState(null)
  const [previewUrl, setPreviewUrl] = useState(null)
  const [progress, setProgress] = useState(0)
  const [isUploading, setIsUploading] = useState(false)

  const handleFileChange = (e) => {
    const file = e.target.files?.[0]
    if (file) {
      setVideo(file)
      setPreviewUrl(URL.createObjectURL(file))
    }
  }

  const handleUpload = async () => {
    if (!video) return alert("Please select a video first")
    setIsUploading(true)

    const formData = new FormData()
    formData.append("video", video)

    const postVideo = await fetch('/api/video',{
      method:"POST",
      body:formData
    })

    const data = await postVideo.json()
    console.log(data)

  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black flex items-center justify-center px-4">
      <div className="max-w-lg w-full bg-gray-800/70 border border-gray-700 rounded-2xl shadow-xl p-6">
        <h1 className="md:text-3xl font-bold text-white text-center mb-6">
          🎥 Upload Your Video
        </h1>

        <div className="flex flex-col items-center">
          {!previewUrl ? (
            <label className="w-full border-2 border-dashed border-gray-600 rounded-xl p-10 text-center cursor-pointer hover:border-indigo-500 transition">
              <input
                type="file"
                accept="video/*"
                className="hidden"
                onChange={handleFileChange}
              />
              <span className="text-gray-400">
                Drag & drop or <span className="text-indigo-400">browse</span> your video
              </span>
            </label>
          ) : (
            <div className="w-full">
              <video
                controls
                src={previewUrl}
                className="rounded-lg mb-4 w-full border border-gray-700"
              />
              <button
                onClick={() => {
                  setPreviewUrl(null)
                  setVideo(null)
                }}
                className="text-sm text-gray-400 hover:text-red-400"
              >
                Remove video
              </button>
            </div>
          )}
        </div>

        {isUploading && (
          <div className="mt-4 w-full bg-gray-700 rounded-full h-3 overflow-hidden">
            <div
              className="bg-indigo-500 h-3 transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>
        )}

        <button
          onClick={handleUpload}
          disabled={!video || isUploading}
          className="mt-6 w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 rounded-lg transition disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isUploading ? `Uploading ${progress}%...` : "Upload Video"}
        </button>
      </div>
    </div>
  )
}
