import { getLinks, addLink, deleteLink } from '@/app/actions/links';
import { Trash2, Link as LinkIcon, Plus } from 'lucide-react';
import Link from 'next/link';

export const metadata = {
  title: 'Admin - Manage Hyperlinks',
};

export default async function AdminLinksPage() {
  const links = await getLinks();

  return (
    <div className="max-w-4xl mx-auto p-6 md:p-8 py-20 min-h-screen">
      <div className="flex justify-between items-center mb-10">
        <h1 className="text-3xl font-bold text-slate-900 flex items-center gap-3">
          <LinkIcon className="text-ocean" size={32} /> 
          Manage Hyperlinks
        </h1>
        <Link href="/" className="text-sm font-semibold text-slate-500 hover:text-ocean transition-colors flex items-center gap-2">
          &larr; Back to Site
        </Link>
      </div>

      {/* Add New Link Section */}
      <div className="bg-white p-6 md:p-8 rounded-2xl shadow-sm border border-slate-200 mb-10">
        <h2 className="text-xl font-bold text-slate-900 mb-6 flex items-center gap-2">
          <Plus size={24} className="text-ocean" /> Add New Link
        </h2>
        
        <form action={addLink} className="grid grid-cols-1 md:grid-cols-12 gap-6 items-end">
          <div className="flex flex-col gap-2 md:col-span-5">
            <label htmlFor="title" className="text-sm font-semibold text-slate-700">Display Title</label>
            <input 
              type="text" 
              id="title" 
              name="title" 
              required 
              className="border border-slate-300 rounded-xl p-3 outline-none focus:border-ocean focus:ring-1 focus:ring-ocean transition-all" 
              placeholder="e.g. Partner Portal" 
            />
          </div>
          
          <div className="flex flex-col gap-2 md:col-span-5">
            <label htmlFor="url" className="text-sm font-semibold text-slate-700">URL</label>
            <input 
              type="url" 
              id="url" 
              name="url" 
              required 
              className="border border-slate-300 rounded-xl p-3 outline-none focus:border-ocean focus:ring-1 focus:ring-ocean transition-all" 
              placeholder="https://" 
            />
          </div>
          
          <button 
            type="submit" 
            className="bg-ocean text-white font-bold flex items-center justify-center p-3 rounded-xl hover:bg-ocean/90 hover:shadow-lg transition-all md:col-span-2 h-[50px]"
          >
            Save
          </button>
        </form>
      </div>

      {/* Active Links Section */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="p-6 border-b border-slate-200 bg-slate-50/50">
          <h2 className="text-xl font-bold text-slate-900">Active Links ({links.length})</h2>
          <p className="text-sm text-slate-500 mt-1">These URLs are currently being displayed on your website.</p>
        </div>
        
        <div className="divide-y divide-slate-100">
          {links.length === 0 ? (
            <div className="p-12 text-center flex flex-col items-center justify-center text-slate-500">
              <LinkIcon size={48} className="text-slate-200 mb-4" />
              <p className="text-lg font-medium">No hyperlinks added yet.</p>
              <p className="text-sm">Use the form above to add your first resource link.</p>
            </div>
          ) : (
            links.map((link) => (
              <div key={link.id} className="p-6 flex flex-col md:flex-row items-start md:items-center justify-between hover:bg-slate-50/80 transition-colors gap-4">
                <div className="flex-1">
                  <h3 className="font-bold text-lg text-slate-900 mb-1">{link.title}</h3>
                  <a href={link.url} target="_blank" rel="noreferrer" className="text-sm font-medium text-ocean hover:underline truncate max-w-full md:max-w-md inline-flex items-center gap-1">
                    {link.url}
                  </a>
                </div>
                
                <form action={deleteLink.bind(null, link.id)}>
                  <button 
                    type="submit" 
                    className="p-3 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-xl transition-all" 
                    title="Delete Link"
                  >
                    <Trash2 size={20} />
                  </button>
                </form>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
