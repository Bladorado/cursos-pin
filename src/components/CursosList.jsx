'use client'

import { useEffect, useState } from 'react'
import useCursoStore from '../store/cursoStore'

export default function CursosList() {
  // ========== TRAEMOS lo que necesitamos del Store ==========
  const { 
    cursos,           // Lista de cursos
    loading,          // Estado de carga
    error,            // Mensaje de error
    fetchCursos,      // Función para obtener cursos
    insertarCurso,    // Función para insertar
    eliminarCurso,    // Función para eliminar
    limpiarError,     // Función para limpiar errores
    editarCurso,      // ✅ YA ESTÁ (bien!)
  } = useCursoStore()
  
  // Estado LOCAL solo para el formulario (no va al store)
  const [formData, setFormData] = useState({
    nombre: '',
    modalidad: 'online',
    horas: ''
  })

  // 🔴 **1. FALTABAN: Estados para el modal de edición**
  const [editando, setEditando] = useState(false)           // ¿Modal abierto?
  const [cursoEditando, setCursoEditando] = useState(null)  // ¿Qué curso editamos?
  const [editData, setEditData] = useState({                // Datos en el modal
    nombre: '',
    modalidad: 'online',
    horas: ''
  })

  // Cargar cursos cuando el componente se monta
  useEffect(() => {
    fetchCursos()
  }, [])

  // Manejar cambios en el formulario de CREAR
  function handleInputChange(e) {
    const { name, value } = e.target
    setFormData({ ...formData, [name]: value })
  }

  // 🔴 **2. FALTABA: Manejar cambios en el formulario de EDITAR**
  function handleEditChange(e) {
    const { name, value } = e.target
    setEditData({ ...editData, [name]: value })
  }

  // Manejar envío del formulario CREAR
  async function handleSubmit(e) {
    e.preventDefault()
    
    if (!formData.nombre.trim()) {
      alert('El nombre es obligatorio')
      return
    }
    
    if (!formData.horas || formData.horas <= 0) {
      alert('Las horas deben ser un número positivo')
      return
    }

    const nuevoCurso = {
      nombre: formData.nombre,
      modalidad: formData.modalidad,
      horas: parseInt(formData.horas)
    }

    const exito = await insertarCurso(nuevoCurso)
    
    if (exito) {
      setFormData({ nombre: '', modalidad: 'online', horas: '' })
    } else {
      alert('Error al crear el curso')
    }
  }

  // 🔴 **3. FALTABA: Función para abrir el modal de edición**
  function abrirEditor(curso) {
    setCursoEditando(curso)
    setEditData({
      nombre: curso.nombre,
      modalidad: curso.modalidad,
      horas: curso.horas.toString()
    })
    setEditando(true)
  }

  // 🔴 **4. FALTABA: Función para guardar la edición**
  async function guardarEdicion(e) {
    e.preventDefault()
    
    const cursoActualizado = {
      nombre: editData.nombre,
      modalidad: editData.modalidad,
      horas: parseInt(editData.horas)
    }
    
    const exito = await editarCurso(cursoEditando.id, cursoActualizado)
    
    if (exito) {
      setEditando(false)      // Cerrar modal
      setCursoEditando(null)  // Limpiar curso seleccionado
    } else {
      alert('Error al editar el curso')
    }
  }

  // Manejar eliminación
  async function handleEliminar(id, nombre) {
    if (confirm(`¿Eliminar el curso "${nombre}"?`)) {
      await eliminarCurso(id)
    }
  }

  // Mostrar errores si existen
  if (error) {
    return (
      <div className="p-6">
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
          <p>Error: {error}</p>
          <button 
            onClick={limpiarError}
            className="mt-2 bg-red-500 text-white px-3 py-1 rounded"
          >
            Cerrar
          </button>
        </div>
      </div>
    )
  }

  // Mostrar loading
  if (loading && cursos.length === 0) {
    return <div className="p-6">Cargando cursos...</div>
  }

  return (
    <div className="p-6 max-w-4xl mx-auto text-black">
      <h1 className="text-2xl font-bold mb-6">📚 Gestión de Cursos</h1>

      {/* FORMULARIO PARA CREAR CURSO */}
      <form onSubmit={handleSubmit} className="mb-8 p-4 border rounded-lg bg-gray-50">
        <h2 className="text-xl mb-4 font-semibold text-black">➕ Nuevo Curso</h2>
        
        <div className="space-y-4">
          <input
            type="text"
            name="nombre"
            placeholder="Nombre del curso"
            value={formData.nombre}
            onChange={handleInputChange}
            className="w-full p-2 border rounded"
            required
          />
          
          <select
            name="modalidad"
            value={formData.modalidad}
            onChange={handleInputChange}
            className="w-full p-2 border rounded"
          >
            <option value="online">🌐 Online</option>
            <option value="presencial">🏫 Presencial</option>
          </select>
          
          <input
            type="number"
            name="horas"
            placeholder="Horas"
            value={formData.horas}
            onChange={handleInputChange}
            className="w-full p-2 border rounded"
            required
            min="1"
          />
          
          <button 
            type="submit" 
            className="w-full bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
            disabled={loading}
          >
            {loading ? 'Creando...' : 'Crear Curso'}
          </button>
        </div>
      </form>

      {/* LISTADO DE CURSOS */}
      <div>
        <h2 className="text-xl mb-4 font-semibold">📋 Listado de Cursos ({cursos.length})</h2>
        
        {cursos.length === 0 ? (
          <p className="text-gray-500">No hay cursos disponibles. ¡Crea uno!</p>
        ) : (
          <div className="space-y-3">
            {cursos.map(curso => (
              <div key={curso.id} className="border rounded-lg p-4 flex justify-between items-center hover:shadow-md transition bg-amber-100">
                <div>
                  <h3 className="font-semibold text-lg">{curso.nombre}</h3>
                  <p className="text-sm text-gray-600">
                    {curso.modalidad === 'online' ? '🌐 Online' : '🏫 Presencial'} | 
                    ⏱️ {curso.horas} horas
                  </p>
                  <p className="text-xs text-gray-400">
                    📅 Creado: {new Date(curso.created_at).toLocaleDateString()}
                  </p>
                  {curso.updated_at && curso.updated_at !== curso.created_at && (
                    <p className="text-xs text-gray-400">
                      ✏️ Editado: {new Date(curso.updated_at).toLocaleDateString()}
                    </p>
                  )}
                </div>
                
                {/* 🔴 5. FALTABA: Botón de EDITAR */}
                <div className="flex gap-2">
                  <button
                    onClick={() => abrirEditor(curso)}
                    className="bg-yellow-500 text-white px-3 py-1 rounded hover:bg-yellow-600"
                    disabled={loading}
                  >
                    ✏️ Editar
                  </button>
                  
                  <button
                    onClick={() => handleEliminar(curso.id, curso.nombre)}
                    className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
                    disabled={loading}
                  >
                    🗑️ Eliminar
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* 🔴 6. FALTABA: MODAL DE EDICIÓN */}
      {editando && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-xl max-w-md w-full mx-4">
            <div className="p-6">
              <h2 className="text-2xl font-bold text-gray-800 mb-4">
                ✏️ Editar Curso
              </h2>
              
              <form onSubmit={guardarEdicion}>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Nombre del curso
                    </label>
                    <input
                      type="text"
                      name="nombre"
                      value={editData.nombre}
                      onChange={handleEditChange}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                      required
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Modalidad
                    </label>
                    <select
                      name="modalidad"
                      value={editData.modalidad}
                      onChange={handleEditChange}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                    >
                      <option value="online">🌐 Online</option>
                      <option value="presencial">🏫 Presencial</option>
                    </select>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Horas
                    </label>
                    <input
                      type="number"
                      name="horas"
                      value={editData.horas}
                      onChange={handleEditChange}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                      min="1"
                      required
                    />
                  </div>
                  
                  <div className="flex gap-3 pt-4">
                    <button
                      type="submit"
                      className="flex-1 bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition font-semibold"
                      disabled={loading}
                    >
                      {loading ? 'Guardando...' : '💾 Guardar Cambios'}
                    </button>
                    
                    <button
                      type="button"
                      onClick={() => setEditando(false)}
                      className="flex-1 bg-gray-300 text-gray-700 py-2 rounded-lg hover:bg-gray-400 transition font-semibold"
                    >
                      ❌ Cancelar
                    </button>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}