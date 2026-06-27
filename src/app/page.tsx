'use client';

import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';

// Estructura para TypeScript adaptada a las columnas estándar de Supabase
interface Invitado {
  id: number;
  nombre: string;
  asistira: boolean;
  mensaje: string | null;
  created_at: string;
}

export default function Home() {
  const [nombre, setNombre] = useState<string>('');
  const [asistira, setAsistira] = useState<string>('true');
  const [mensaje, setMensaje] = useState<string>('');
  const [lista, setLista] = useState<Invitado[]>([]);
  const [cargando, setCargando] = useState<boolean>(false);

  // Obtener las confirmaciones actuales desde Supabase
  const obtenerConfirmaciones = async () => {
    const { data, error } = await supabase
      .from('confirmaciones')
      .select('*')
      .order('created_at', { ascending: false }); // Usando 'created_at' por defecto
    
    if (!error && data) {
      setLista(data as Invitado[]);
    } else if (error) {
      console.error("Error al obtener datos:", error.message);
    }
  };

  useEffect(() => {
    obtenerConfirmaciones();
  }, []);

  // Enviar el formulario a la base de datos
  const manejarEnvio = async (e: React.FormEvent) => {
    e.preventDefault();
    setCargando(true);

    // Mandamos exactamente los campos requeridos
    const { error } = await supabase
      .from('confirmaciones')
      .insert([
        { 
          nombre: nombre, 
          asistira: asistira === 'true', 
          mensaje: mensaje.trim() || null 
        }
      ]);

    setCargando(false);

    if (!error) {
      setNombre('');
      setMensaje('');
      obtenerConfirmaciones(); // Recargar la lista automáticamente en pantalla
      alert('¡Gracias por confirmar!');
    } else {
      console.error("Error de Supabase al insertar:", error);
      alert(`Hubo un error al guardar tu confirmación: ${error.message}`);
    }
  };

  return (
    <main className="min-h-screen bg-rose-50 text-stone-800 p-6 flex flex-col items-center">
      <div className="max-w-2xl w-full space-y-8 bg-white p-8 rounded-2xl shadow-sm border border-rose-100 mt-10">
        
        {/* Cabecera */}
        <div className="text-center space-y-2">
          <h1 className="text-4xl font-serif text-rose-700">Nuestra Boda</h1>
          <p className="text-stone-500 italic">Por favor, confirma tu asistencia</p>
        </div>

        {/* Formulario */}
        <form onSubmit={manejarEnvio} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-stone-600 mb-1">Nombre Completo</label>
            <input 
              type="text" 
              required 
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
              className="w-full p-3 border border-stone-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-rose-300"
              placeholder="Ej. Juan Pérez"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-stone-600 mb-1">¿Asistirás?</label>
            <select 
              value={asistira}
              onChange={(e) => setAsistira(e.target.value)}
              className="w-full p-3 border border-stone-200 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-rose-300"
            >
              <option value="true">Sí, ¡allí estaré!</option>
              <option value="false">Lo siento, no puedo ir</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-stone-600 mb-1">Mensaje para los novios (Opcional)</label>
            <textarea 
              value={mensaje}
              onChange={(e) => setMensaje(e.target.value)}
              className="w-full p-3 border border-stone-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-rose-300"
              placeholder="¡Felicidades! o alguna restricción alimenticia..."
              rows={3}
            />
          </div>

          <button 
            type="submit" 
            disabled={cargando}
            className="w-full bg-rose-600 hover:bg-rose-700 text-white font-medium py-3 rounded-lg transition-colors disabled:bg-rose-300"
          >
            {cargando ? 'Enviando...' : 'Confirmar Asistencia'}
          </button>
        </form>

        <hr className="border-rose-100" />

        {/* Lista de invitados que ya confirmaron */}
        <div className="space-y-4">
          <h2 className="text-xl font-serif text-stone-700">Invitados confirmados:</h2>
          <div className="max-h-60 overflow-y-auto space-y-2 pr-2">
            {lista.length === 0 ? (
              <p className="text-sm text-stone-400 italic text-center">Nadie ha confirmado aún.</p>
            ) : (
              lista.map((invitado) => (
                <div key={invitado.id} className="p-3 bg-stone-50 rounded-lg border border-stone-100 flex justify-between items-start text-sm">
                  <div>
                    <span className="font-semibold block">{invitado.nombre}</span>
                    {invitado.mensaje && <span className="text-stone-500 italic">"{invitado.mensaje}"</span>}
                  </div>
                  <span className={`px-2 py-1 rounded text-xs font-bold ${invitado.asistira ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                    {invitado.asistira ? 'Asistirá' : 'No asistirá'}
                  </span>
                </div>
              ))
            )}
          </div>
        </div>

      </div>
    </main>
  );
}
