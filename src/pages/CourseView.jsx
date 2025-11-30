import React, { useState, useEffect } from 'react'
import { PlayCircle, FileAudio } from 'lucide-react'
import { supabase } from '../services/client'

const CourseView = () => {
  const [listaLecciones, setListaLecciones] = useState([])
  const [leccionActual, setLeccionActual] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const cargarLecciones = async () => {
      try {
        const { data, error } = await supabase
          .from('lecciones')
          .select('*')
          .order('id', { ascending: true })

        if (error) {
          console.error('Error al cargar lecciones:', error)
          return
        }

        if (data && data.length > 0) {
          setListaLecciones(data)
          setLeccionActual(data[0])
        }
      } catch (error) {
        console.error('Error inesperado:', error)
      } finally {
        setLoading(false)
      }
    }

    cargarLecciones()
  }, [])

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="flex items-center justify-center min-h-[60vh]">
          <div className="text-center">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mb-4"></div>
            <p className="text-xl text-slate-600">Cargando...</p>
          </div>
        </div>
      </div>
    )
  }

  if (!leccionActual || listaLecciones.length === 0) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="flex items-center justify-center min-h-[60vh]">
          <p className="text-xl text-slate-600">No hay lecciones disponibles</p>
        </div>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Columna Izquierda: Video y Contenido */}
        <div className="lg:col-span-2 space-y-6">
          {/* Reproductor de Video */}
          <div className="rounded-lg overflow-hidden aspect-video bg-black">
            <video
              src={leccionActual.video_url || leccionActual.videoUrl}
              controls
              className="w-full h-full object-cover"
              poster="https://vitejs.dev/logo-with-shadow.png"
            />
          </div>

          {/* Info de la clase */}
          <div>
            <h1 className="text-3xl font-bold text-slate-900 mb-2">{leccionActual.titulo}</h1>
            <p className="text-slate-600 leading-relaxed">{leccionActual.descripcion}</p>
          </div>

          {/* Reproductor de Audio */}
          <div className="bg-slate-100 p-4 rounded-lg border border-slate-200">
            <div className="flex items-center gap-2 mb-3 text-slate-700 font-semibold">
              <FileAudio className="w-5 h-5" />
              <h3>Material de Audio</h3>
            </div>
            <audio controls className="w-full h-10">
              <source src="https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3" type="audio/mpeg" />
              Tu navegador no soporta el elemento de audio.
            </audio>
          </div>
        </div>

        {/* Columna Derecha: Temario */}
        <div className="bg-white p-6 rounded-xl shadow-lg h-fit border border-slate-100">
          <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
            <PlayCircle className="w-5 h-5 text-blue-600" />
            Temario del Curso
          </h2>
          <div className="space-y-2">
            {listaLecciones.map((leccion) => (
              <button
                key={leccion.id}
                onClick={() => setLeccionActual(leccion)}
                className={`w-full text-left p-4 rounded-lg transition-all duration-200 border ${
                  leccionActual.id === leccion.id
                    ? 'bg-blue-50 border-blue-200 text-blue-700 font-medium shadow-sm'
                    : 'hover:bg-slate-50 border-transparent text-slate-600 hover:text-slate-900'
                }`}
              >
                Lección {leccion.id}: {leccion.titulo}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default CourseView
