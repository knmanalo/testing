import React from 'react';
import { Mail, MapPin } from 'lucide-react';

const TEAM_MEMBERS = [
  { id: '1', name: 'Sarah Miller', role: 'Head of Product', location: 'New York', img: 'https://picsum.photos/id/64/200/200', bio: 'Coffee enthusiast. 10 years in SaaS.' },
  { id: '2', name: 'David Kim', role: 'Senior Designer', location: 'San Francisco', img: 'https://picsum.photos/id/91/200/200', bio: 'Loves typography and hiking.' },
  { id: '3', name: 'Jessica Lee', role: 'Frontend Engineer', location: 'Remote (Austin)', img: 'https://picsum.photos/id/177/200/200', bio: 'React wizard. Dog mom.' },
  { id: '4', name: 'Marcus Johnson', role: 'Product Manager', location: 'London', img: 'https://picsum.photos/id/15/200/200', bio: 'Bridge between dev and design.' },
  { id: '5', name: 'Emily Chen', role: 'UX Researcher', location: 'Toronto', img: 'https://picsum.photos/id/342/200/200', bio: 'Asking the why behind the what.' },
  { id: '6', name: 'Tom Wilson', role: 'VP of Engineering', location: 'New York', img: 'https://picsum.photos/id/12/200/200', bio: 'Building scalable systems.' },
];

export const Team: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Meet the Team</h1>
          <p className="text-slate-500">People you'll be working with directly.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {TEAM_MEMBERS.map((member) => (
          <div key={member.id} className="bg-white rounded-xl border border-slate-200 overflow-hidden hover:shadow-md transition-shadow group">
            <div className="h-24 bg-gradient-to-r from-slate-100 to-slate-200"></div>
            <div className="px-6 pb-6 relative">
              <div className="absolute -top-12 left-6 p-1 bg-white rounded-full">
                <img src={member.img} alt={member.name} className="w-24 h-24 rounded-full object-cover" />
              </div>
              <div className="mt-14">
                <h3 className="text-lg font-bold text-slate-900">{member.name}</h3>
                <p className="text-primary-600 font-medium text-sm">{member.role}</p>
                
                <div className="flex items-center gap-2 text-slate-500 text-xs mt-3">
                  <MapPin size={14} />
                  <span>{member.location}</span>
                </div>
                
                <p className="mt-4 text-sm text-slate-600 leading-relaxed">
                  {member.bio}
                </p>

                <div className="mt-6 pt-4 border-t border-slate-100 flex gap-3">
                   <button className="flex-1 py-2 text-sm font-medium text-slate-700 bg-slate-50 hover:bg-slate-100 rounded-lg transition-colors flex items-center justify-center gap-2">
                     <Mail size={16} /> Email
                   </button>
                   <button className="flex-1 py-2 text-sm font-medium text-primary-700 bg-primary-50 hover:bg-primary-100 rounded-lg transition-colors">
                     Say Hello
                   </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
