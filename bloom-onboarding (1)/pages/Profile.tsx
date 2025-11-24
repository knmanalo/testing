import React, { useState } from 'react';
import { UserProfile } from '../types';
import { Sparkles, Save, User as UserIcon, MapPin, Briefcase } from 'lucide-react';
import { enhanceBio } from '../services/geminiService';

interface ProfileProps {
  profile: UserProfile;
  onUpdate: (profile: UserProfile) => void;
}

export const Profile: React.FC<ProfileProps> = ({ profile, onUpdate }) => {
  const [formData, setFormData] = useState<UserProfile>(profile);
  const [isGenerating, setIsGenerating] = useState(false);
  const [saved, setSaved] = useState(false);

  const handleChange = (field: keyof UserProfile, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    setSaved(false);
  };

  const handleFactChange = (index: number, value: string) => {
    const newFacts = [...formData.funFacts];
    newFacts[index].answer = value;
    setFormData(prev => ({ ...prev, funFacts: newFacts }));
    setSaved(false);
  };

  const handleEnhanceBio = async () => {
    if (!formData.bio) return;
    setIsGenerating(true);
    const enhanced = await enhanceBio(formData.bio, formData.role);
    setFormData(prev => ({ ...prev, bio: enhanced }));
    setIsGenerating(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdate(formData);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">My Profile</h1>
          <p className="text-slate-500 mt-1">Introduce yourself to the team.</p>
        </div>
        {saved && (
          <span className="text-green-600 font-medium animate-fade-in flex items-center gap-2">
            <CheckCircle size={16} /> Saved!
          </span>
        )}
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Basic Info */}
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
          <h2 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
            <UserIcon size={20} className="text-primary-600" />
            Basic Info
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Full Name</label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => handleChange('name', e.target.value)}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Role</label>
              <div className="relative">
                <Briefcase size={16} className="absolute left-3 top-3 text-slate-400" />
                <input
                  type="text"
                  value={formData.role}
                  onChange={(e) => handleChange('role', e.target.value)}
                  className="w-full pl-10 pr-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none"
                />
              </div>
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-slate-700 mb-1">Location</label>
              <div className="relative">
                <MapPin size={16} className="absolute left-3 top-3 text-slate-400" />
                <input
                  type="text"
                  value={formData.location}
                  onChange={(e) => handleChange('location', e.target.value)}
                  className="w-full pl-10 pr-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Bio Section */}
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-bold text-slate-900">Bio</h2>
            <button
              type="button"
              onClick={handleEnhanceBio}
              disabled={isGenerating || !formData.bio}
              className="text-xs flex items-center gap-1.5 bg-indigo-50 text-indigo-700 px-3 py-1.5 rounded-full font-medium hover:bg-indigo-100 transition-colors disabled:opacity-50"
            >
              <Sparkles size={14} />
              {isGenerating ? 'Enhancing...' : 'Enhance with AI'}
            </button>
          </div>
          <textarea
            value={formData.bio}
            onChange={(e) => handleChange('bio', e.target.value)}
            rows={4}
            placeholder="Tell us a bit about yourself..."
            className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none resize-none"
          />
          <p className="text-xs text-slate-500 mt-2">
            Tip: Mention your background, hobbies, and what you're excited about!
          </p>
        </div>

        {/* Fun Facts */}
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
          <h2 className="text-lg font-bold text-slate-900 mb-4">Get to Know Me</h2>
          <div className="space-y-4">
            {formData.funFacts.map((fact, index) => (
              <div key={index}>
                <label className="block text-sm font-medium text-slate-700 mb-1">{fact.question}</label>
                <input
                  type="text"
                  value={fact.answer}
                  onChange={(e) => handleFactChange(index, e.target.value)}
                  placeholder="Your answer..."
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none"
                />
              </div>
            ))}
          </div>
        </div>

        <div className="flex justify-end">
          <button
            type="submit"
            className="flex items-center gap-2 bg-primary-600 text-white px-8 py-3 rounded-xl font-semibold hover:bg-primary-700 shadow-lg hover:shadow-xl transition-all"
          >
            <Save size={20} />
            Save Profile
          </button>
        </div>
      </form>
    </div>
  );
};
import { CheckCircle } from 'lucide-react';