import React, { useEffect, useState } from 'react';
import api from '../services/api';

interface Category {
  id: number;
  name: string;
  description: string;
}

export function CategoriesPage() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  
  // Form state
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [loading, setLoading] = useState(false);

  const fetchCategories = async () => {
    try {
      const res = await api.get('/categorias');
      setCategories(res.data);
    } catch (error) {
      console.error('Error fetching categories:', error);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  const toggleDrawer = (category?: Category) => {
    if (category) {
      setEditingId(category.id);
      setName(category.name);
      setDescription(category.description || '');
      setIsDrawerOpen(true);
    } else if (isDrawerOpen) {
      setIsDrawerOpen(false);
      setEditingId(null);
    } else {
      setEditingId(null);
      setName('');
      setDescription('');
      setIsDrawerOpen(true);
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      if (editingId) {
        await api.put(`/categorias/${editingId}`, { name, description });
      } else {
        await api.post('/categorias', { name, description });
      }
      setIsDrawerOpen(false);
      fetchCategories();
    } catch (error) {
      console.error('Error saving category:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: number) => {
    if (!window.confirm('¿Estás seguro de eliminar esta categoría?')) return;
    try {
      await api.delete(`/categorias/${id}`);
      fetchCategories();
    } catch (error) {
      alert('Error al eliminar: Es posible que existan productos asociados a esta categoría.');
    }
  };

  return (
    <div className="flex min-h-screen bg-slate-50 text-slate-800 font-sans">
      
      {/* Barra de Navegación Lateral (Sidebar) */}
      <aside className="w-[280px] bg-white border-r border-slate-200 flex flex-col sticky top-0 h-screen shrink-0 z-20">
        <div className="p-6 flex items-center gap-2">
          <div className="w-8 h-8 bg-slate-900 flex items-center justify-center rounded-lg">
            <span className="material-symbols-outlined text-white text-lg">inventory_2</span>
          </div>
          <span className="text-lg font-bold text-slate-900 tracking-tight">Inventory Master</span>
        </div>
        
        <nav className="flex-1 px-4 py-4 space-y-1 overflow-y-auto">
          <a className="flex items-center gap-3 px-4 py-2.5 rounded-lg text-slate-500 hover:bg-slate-50 transition-colors" href="#">
            <span className="material-symbols-outlined">dashboard</span>
            <span className="text-sm font-medium">Dashboard</span>
          </a>
          <a className="flex items-center gap-3 px-4 py-2.5 rounded-lg text-slate-500 hover:bg-slate-50 transition-colors" href="#">
            <span className="material-symbols-outlined">package_2</span>
            <span className="text-sm font-medium">Products</span>
          </a>
          <a className="flex items-center gap-3 px-4 py-2.5 rounded-lg bg-slate-100 text-slate-900 font-bold transition-colors" href="#">
            <span className="material-symbols-outlined">category</span>
            <span className="text-sm font-medium">Categories</span>
          </a>
          <a className="flex items-center gap-3 px-4 py-2.5 rounded-lg text-slate-500 hover:bg-slate-50 transition-colors" href="#">
            <span className="material-symbols-outlined">warehouse</span>
            <span className="text-sm font-medium">Inventory</span>
          </a>
          <div className="pt-4 pb-2 px-4">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">System</span>
          </div>
          <a className="flex items-center gap-3 px-4 py-2.5 rounded-lg text-slate-500 hover:bg-slate-50 transition-colors" href="#">
            <span className="material-symbols-outlined">api</span>
            <span className="text-sm font-medium">Hardware API</span>
          </a>
        </nav>
        
        <div className="p-4 border-t border-slate-200">
          <div className="flex items-center gap-3 p-2 rounded-xl bg-slate-50">
            <div className="w-10 h-10 rounded-full bg-slate-200 border border-slate-300 flex items-center justify-center">
              <span className="material-symbols-outlined text-slate-500">person</span>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs font-bold text-slate-800 truncate">Operator Terminal</p>
              <p className="text-[10px] text-slate-400 truncate">Master Admin</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Área de Contenido Principal */}
      <main className="flex-1 min-w-0 flex flex-col bg-slate-50">
        
        {/* Cabecera Superior */}
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-6 sticky top-0 z-10">
          <div className="flex items-center gap-4 flex-1">
            <h1 className="text-xl font-bold text-slate-900">Category Configuration</h1>
          </div>
          <div className="flex items-center gap-4">
            <button 
              type="button"
              onClick={() => toggleDrawer()}
              className="flex items-center gap-2 bg-[#006a61] hover:bg-[#005049] text-white px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-wider shadow-sm transition-all active:scale-95"
            >
              <span className="material-symbols-outlined text-[18px]">add</span>
              Add Category
            </button>
          </div>
        </header>

        {/* Sección de la Tabla de Categorías */}
        <div className="p-6 max-w-[1440px] w-full mx-auto">
          <div className="bg-white border border-slate-200 rounded-lg shadow-sm overflow-hidden">
            <div className="p-4 border-b border-slate-200 flex items-center justify-between bg-slate-50/50">
              <span className="text-xs font-semibold text-slate-500">
                Displaying {categories.length} registered system classifications
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50 text-slate-500 text-[11px] uppercase font-bold border-b border-slate-200 tracking-wider">
                    <th className="px-6 py-3 w-24">ID</th>
                    <th className="px-6 py-3">Classification Name</th>
                    <th className="px-6 py-3">Technical Description</th>
                    <th className="px-6 py-3 text-right w-32">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-sm">
                  {categories.length === 0 ? (
                    <tr>
                      <td colSpan={4} className="py-12 text-center text-slate-400 font-medium">
                        <span className="material-symbols-outlined text-4xl mb-1 block text-slate-300">category</span>
                        No category records mapped in local database.
                      </td>
                    </tr>
                  ) : (
                    categories.map((cat) => (
                      <tr key={cat.id} className="hover:bg-slate-50 transition-colors group">
                        <td className="px-6 py-4 font-mono text-xs text-slate-400">#CAT-{cat.id}</td>
                        <td className="px-6 py-4 font-semibold text-slate-900">{cat.name}</td>
                        <td className="px-6 py-4 text-slate-500">{cat.description || 'No description supplied.'}</td>
                        <td className="px-6 py-4 text-right">
                          <div className="flex items-center justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                            <button 
                              type="button"
                              onClick={() => toggleDrawer(cat)}
                              className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-slate-100 text-slate-500 hover:text-teal-600 transition-colors"
                            >
                              <span className="material-symbols-outlined text-[20px]">edit</span>
                            </button>
                            <button 
                              type="button"
                              onClick={() => handleDelete(cat.id)}
                              className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-red-50 text-slate-500 hover:text-red-600 transition-colors"
                            >
                              <span className="material-symbols-outlined text-[20px]">delete</span>
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </main>

      {/* Capa de Fondo Oscuro para el Drawer */}
      {isDrawerOpen && (
        <div 
          onClick={() => toggleDrawer()}
          className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-[100] transition-opacity duration-300 animate-in fade-in"
        ></div>
      )}

      {/* Panel Deslizante Lateral (Add/Edit Category Drawer) */}
      <aside className={`fixed top-0 right-0 h-full w-full max-w-[450px] bg-white z-[101] border-l border-slate-200 shadow-2xl flex flex-col transition-transform duration-300 ease-in-out ${isDrawerOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <form onSubmit={handleSave} className="h-full flex flex-col justify-between">
          
          <div className="p-6 border-b border-slate-200 flex items-center justify-between bg-slate-50/50">
            <div>
              <h3 className="text-lg font-bold text-slate-900">
                {editingId ? 'Modify System Category' : 'New System Category'}
              </h3>
              <p className="text-[10px] text-slate-400 font-bold uppercase tracking-tight">
                {editingId ? 'Update Classification Parameter' : 'Manual Grouping Registration'}
              </p>
            </div>
            <button 
              type="button"
              onClick={() => toggleDrawer()}
              className="w-10 h-10 flex items-center justify-center rounded-lg hover:bg-slate-200 text-slate-400 transition-colors"
            >
              <span className="material-symbols-outlined">close</span>
            </button>
          </div>

          {/* Form Fields */}
          <div className="flex-1 overflow-y-auto p-6 space-y-5">
            <div className="space-y-1">
              <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider">Category Name</label>
              <input 
                type="text" 
                className="w-full p-3 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-800 focus:border-slate-900 focus:bg-white focus:outline-none focus:ring-0 transition-all"
                placeholder="e.g. POWER_TOOLS"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>

            <div className="space-y-1">
              <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider">Technical Description</label>
              <textarea 
                className="w-full p-3 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-800 focus:border-slate-900 focus:bg-white focus:outline-none focus:ring-0 transition-all resize-none" 
                placeholder="Specify the types of infrastructure assets contained under this grouping..." 
                rows={4}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              ></textarea>
            </div>
          </div>

          {/* Form Actions */}
          <div className="p-6 border-t border-slate-200 bg-slate-50 flex gap-4">
            <button 
              type="button"
              onClick={() => toggleDrawer()}
              className="flex-1 py-3 border border-slate-300 bg-white text-slate-600 text-xs font-bold uppercase rounded-lg hover:bg-slate-50 transition-all active:scale-95"
            >
              Cancel
            </button>
            <button 
              type="submit"
              disabled={loading}
              className="flex-1 py-3 bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold uppercase rounded-lg shadow-md transition-all active:scale-95 tracking-wider disabled:opacity-50"
            >
              {loading ? 'STORING...' : (editingId ? 'Update Category' : 'Register Class')}
            </button>
          </div>
          
        </form>
      </aside>

    </div>
  );
}