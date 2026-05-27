import { create } from 'zustand'
import { supabase } from '../app/utils/supabase/client'

const useCursoStore = create((set, get) => ({
  // ========== ESTADO (datos que guardamos) ==========
  cursos: [],           // Lista de cursos
  loading: false,       // Para saber si está cargando
  error: null,          // Para guardar errores
  
  // ========== ACCIONES (funciones que modifican el estado) ==========
  
  // 1. Obtener todos los cursos
  fetchCursos: async () => {
    set({ loading: true, error: null })  // Activamos loading
    
    const { data, error } = await supabase
      .from('cursos')
      .select('*')
      .order('created_at', { ascending: false })
    
    if (error) {
      set({ error: error.message, loading: false })
    } else {
      set({ cursos: data, loading: false })
    }
  },
  
  // 2. Insertar un nuevo curso
  insertarCurso: async (nuevoCurso) => {
    set({ loading: true })
    
    const { data, error } = await supabase
      .from('cursos')
      .insert([nuevoCurso])
      .select()
    
    if (error) {
      set({ error: error.message, loading: false })
      return false
    } else {
      // Actualizamos el estado: añadimos el nuevo curso al principio
      set(state => ({ 
        cursos: [data[0], ...state.cursos],
        loading: false 
      }))
      return true
    }
  },

    // ✅ NUEVA FUNCIÓN: Editar curso
    editarCurso: async (id, cursoActualizado) => {
        set({ loading: true })
        
        const { data, error } = await supabase
          .from('cursos')
          .update(cursoActualizado)  // Los campos que queremos cambiar
          .eq('id', id)              // El curso específico
          .select()                  // Traer el resultado actualizado
        
        if (error) {
          set({ error: error.message, loading: false })
          return false
        } else {
          // Actualizar la lista local: reemplazar el curso viejo con el nuevo
          set(state => ({
            cursos: state.cursos.map(curso => 
              curso.id === id ? data[0] : curso
            ),
            loading: false
          }))
          return true
        }
      },
  
  // 3. Eliminar un curso
  eliminarCurso: async (id) => {
    const { error } = await supabase
      .from('cursos')
      .delete()
      .eq('id', id)
    
    if (error) {
      set({ error: error.message })
      return false
    } else {
      // Filtramos el curso eliminado
      set(state => ({ 
        cursos: state.cursos.filter(curso => curso.id !== id)
      }))
      return true
    }
  },
  
  // 4. Limpiar errores
  limpiarError: () => set({ error: null })
}))

export default useCursoStore