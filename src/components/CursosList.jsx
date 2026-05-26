'use client'

// Solo importamos lo mínimo necesario
import { useEffect, useState } from 'react'
import { supabase } from '../app/utils/supabase/client'

export default function CursosList() {
  // ESTADO 1: Guarda la lista de cursos
  const [cursos, setCursos] = useState([])
  
  // ESTADO 2: Guarda lo que el usuario escribe en el formulario
  const [nombre, setNombre] = useState('')
  const [modalidad, setModalidad] = useState('online')
  const [horas, setHoras] = useState('')

  // ========== 1. FUNCIÓN PARA VER CURSOS ==========
  async function verCursos() {
    // Pedir a Supabase todos los cursos
    const { data } = await supabase
      .from('cursos')
      .select('*')
    
    // Guardar los cursos en el estado
    setCursos(data)
  }

  // ========== 2. FUNCIÓN PARA CREAR CURSO ==========
  async function crearCurso(e) {
    e.preventDefault() // Evita que se recargue la página
    
    // Preparar el nuevo curso
    const nuevoCurso = {
      nombre: nombre,
      modalidad: modalidad,
      horas: Number(horas)  // Convertir texto a número
    }
    
    // Guardar en Supabase
    const { data } = await supabase
      .from('cursos')
      .insert([nuevoCurso])
      .select()
    
    // Actualizar la lista (añadir el nuevo curso)
    setCursos([data[0], ...cursos])
    
    // Limpiar el formulario
    setNombre('')
    setHoras('')
  }

  // ========== 3. FUNCIÓN PARA ELIMINAR CURSO ==========
  async function eliminarCurso(id) {
    // Borrar de Supabase
    await supabase
      .from('cursos')
      .delete()
      .eq('id', id)
    
    // Actualizar la lista (quitar el curso borrado)
    setCursos(cursos.filter(curso => curso.id !== id))
  }

  // ========== Cargar los cursos cuando abro la página ==========
  useEffect(() => {
    verCursos()
  }, []) // El [] significa "solo al principio"

  // ========== DIBUJAR LA PANTALLA ==========
  return (
    <div style={{ padding: '20px' }}>
      <h1>Gestión de Cursos</h1>

      {/* FORMULARIO PARA CREAR */}
      <form onSubmit={crearCurso} style={{ border: '1px solid #ccc', padding: '20px', marginBottom: '20px' }}>
        <h2>Nuevo Curso</h2>
        
        <input
          type="text"
          placeholder="Nombre del curso"
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
          required
        />
        
        <select value={modalidad} onChange={(e) => setModalidad(e.target.value)}>
          <option value="online">Online</option>
          <option value="presencial">Presencial</option>
        </select>
        
        <input
          type="number"
          placeholder="Horas"
          value={horas}
          onChange={(e) => setHoras(e.target.value)}
          required
        />
        
        <button type="submit">Crear Curso</button>
      </form>

      {/* LISTADO DE CURSOS */}
      <h2>Listado de Cursos</h2>
      
      {cursos.map(curso => (
        <div key={curso.id} style={{ border: '1px solid #ddd', padding: '10px', marginBottom: '10px' }}>
          <h3>{curso.nombre}</h3>
          <p>Modalidad: {curso.modalidad} | Horas: {curso.horas}</p>
          <button onClick={() => eliminarCurso(curso.id)} style={{ backgroundColor: 'red', color: 'white' }}>
            Eliminar
          </button>
        </div>
      ))}
    </div>
  )
}