import React, { useState } from 'react';
import { FileText, Download, CheckCircle, Clock, PenTool } from 'lucide-react';
import { Document } from '../types';

interface DocumentsProps {
  documents: Document[];
  onSign: (id: string) => void;
}

export const Documents: React.FC<DocumentsProps> = ({ documents, onSign }) => {
  const [signingId, setSigningId] = useState<string | null>(null);

  const handleSignClick = (id: string) => {
    setSigningId(id);
    // Simulate signing process
    setTimeout(() => {
      onSign(id);
      setSigningId(null);
    }, 1500);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Documents</h1>
        <p className="text-slate-500 mt-1">Review and sign your employment paperwork.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
          <div className="text-slate-500 font-medium text-sm mb-1">Total Documents</div>
          <div className="text-2xl font-bold">{documents.length}</div>
        </div>
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
          <div className="text-green-600 font-medium text-sm mb-1">Completed</div>
          <div className="text-2xl font-bold">{documents.filter(d => d.status === 'SIGNED').length}</div>
        </div>
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
          <div className="text-orange-500 font-medium text-sm mb-1">Pending Action</div>
          <div className="text-2xl font-bold">{documents.filter(d => d.status === 'PENDING').length}</div>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="divide-y divide-slate-100">
          {documents.map((doc) => (
            <div key={doc.id} className="p-6 flex flex-col md:flex-row md:items-center gap-4 hover:bg-slate-50 transition-colors">
              <div className="p-3 bg-slate-100 rounded-lg text-slate-500">
                <FileText size={24} />
              </div>
              
              <div className="flex-1">
                <h3 className="font-semibold text-slate-900">{doc.title}</h3>
                <div className="flex items-center gap-4 mt-1 text-sm text-slate-500">
                  <span className="uppercase text-xs font-bold tracking-wider bg-slate-100 px-2 py-0.5 rounded">
                    {doc.type}
                  </span>
                  {doc.status === 'SIGNED' ? (
                     <span className="flex items-center gap-1 text-green-600">
                       <CheckCircle size={14} /> Signed on {doc.signedDate}
                     </span>
                  ) : (
                    <span className="flex items-center gap-1 text-orange-600">
                      <Clock size={14} /> Due {doc.dueDate}
                    </span>
                  )}
                </div>
              </div>

              <div className="flex items-center gap-3">
                <button className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-lg transition-colors" title="Download">
                  <Download size={20} />
                </button>
                {doc.status === 'PENDING' ? (
                  <button
                    onClick={() => handleSignClick(doc.id)}
                    disabled={signingId === doc.id}
                    className="flex items-center gap-2 px-4 py-2 bg-primary-600 text-white rounded-lg font-medium hover:bg-primary-700 transition-colors disabled:opacity-50"
                  >
                    {signingId === doc.id ? (
                      <>Signing...</>
                    ) : (
                      <>
                        <PenTool size={18} />
                        Sign Now
                      </>
                    )}
                  </button>
                ) : (
                  <button disabled className="px-4 py-2 bg-slate-100 text-slate-400 rounded-lg font-medium border border-slate-200 cursor-default">
                    Completed
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};