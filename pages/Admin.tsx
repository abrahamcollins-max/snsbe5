import React, { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import { Article, CurriculumItem, Subscriber, SiteSetting } from '../types';
import { Lock, Trash2, Plus, LogOut, Save, Settings, Users, FileText, Download, RefreshCw } from 'lucide-react';

const Admin: React.FC = () => {
  const [session, setSession] = useState<any>(null);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState<'wonders' | 'curriculum' | 'settings' | 'newsletter'>('wonders');

  // Data State
  const [articles, setArticles] = useState<Article[]>([]);
  const [curriculum, setCurriculum] = useState<CurriculumItem[]>([]);
  const [subscribers, setSubscribers] = useState<Subscriber[]>([]);
  const [settings, setSettings] = useState<Record<string, string>>({});

  // Form State
  const [newArticle, setNewArticle] = useState({ title: '', date: '', category: '', snippet: '', full_text: '' });
  const [newCurriculum, setNewCurriculum] = useState({ grade: 1, play: '', planet: '', theme: '', description: '' });

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      const s = data?.session ?? null;
      setSession(s);
      if (s) fetchData();
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
      if (session) fetchData();
    });

    return () => subscription.unsubscribe();
  }, []);

  const fetchData = async () => {
    const { data: wData } = await supabase.from('wonders').select('*').order('id', { ascending: false });
    if (wData) setArticles(wData);

    const { data: cData } = await supabase.from('curriculum').select('*').order('grade', { ascending: true });
    if (cData) setCurriculum(cData);

    // Fetch subscribers (requires table to exist)
    const { data: sData } = await supabase.from('subscribers').select('*').order('created_at', { ascending: false });
    if (sData) setSubscribers(sData);

    // Fetch settings (requires table to exist)
    const { data: setData } = await supabase.from('settings').select('*');
    if (setData) {
        const settingsMap: Record<string, string> = {};
        setData.forEach((s: SiteSetting) => settingsMap[s.key] = s.value);
        setSettings(settingsMap);
    }
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) alert(error.message);
    setLoading(false);
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
  };

  // --- Wonders Logic ---
  const addWonder = async () => {
    if (!newArticle.title) return;
    const { error } = await supabase.from('wonders').insert([newArticle]);
    if (error) alert(error.message);
    else {
      setNewArticle({ title: '', date: '', category: '', snippet: '', full_text: '' });
      fetchData();
    }
  };

  const deleteWonder = async (id: number) => {
    if(!window.confirm("Are thee sure?")) return;
    await supabase.from('wonders').delete().eq('id', id);
    fetchData();
  };

  // --- Curriculum Logic ---
  const addCurriculum = async () => {
    if (!newCurriculum.play) return;
    const { error } = await supabase.from('curriculum').insert([newCurriculum]);
    if (error) alert(error.message);
    else {
      setNewCurriculum({ grade: newCurriculum.grade + 1, play: '', planet: '', theme: '', description: '' });
      fetchData();
    }
  };

  const deleteCurriculum = async (id: number) => {
    if(!window.confirm("Delete this lesson?")) return;
    await supabase.from('curriculum').delete().eq('id', id);
    fetchData();
  };

  // --- Settings Logic ---
  const saveSettings = async () => {
      const updates = Object.entries(settings).map(([key, value]) => ({ key, value }));
      const { error } = await supabase.from('settings').upsert(updates);
      if(error) alert(error.message);
      else alert("Configuration saved.");
  };

  const updateSetting = (key: string, value: string) => {
      setSettings(prev => ({ ...prev, [key]: value }));
  };

  // --- Newsletter Logic ---
  const exportSubscribers = () => {
      const csvContent = "data:text/csv;charset=utf-8," + 
          "ID,Email,Joined\n" + 
          subscribers.map(s => `${s.id},${s.email},${s.created_at}`).join("\n");
      
      const encodedUri = encodeURI(csvContent);
      const link = document.createElement("a");
      link.setAttribute("href", encodedUri);
      link.setAttribute("download", "subscribers.csv");
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
  };

  if (!session) {
    return (
      <div className="pt-40 min-h-screen flex items-center justify-center px-4">
        <div className="bg-magical-950/80 p-8 border border-magical-gold/30 rounded-lg max-w-md w-full backdrop-blur-md shadow-2xl">
          <div className="flex justify-center mb-6">
            <div className="w-16 h-16 bg-magical-900 rounded-full flex items-center justify-center border border-magical-gold/50">
                <Lock className="text-magical-gold w-8 h-8" />
            </div>
          </div>
          <h2 className="text-2xl font-serif text-white text-center mb-6">Archive Access</h2>
          <form onSubmit={handleLogin} className="space-y-4">
            <input
              type="email"
              placeholder="Scribe's Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-magical-900 border border-magical-gold/20 p-3 text-white rounded focus:border-magical-gold outline-none"
            />
            <input
              type="password"
              placeholder="Secret Key"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-magical-900 border border-magical-gold/20 p-3 text-white rounded focus:border-magical-gold outline-none"
            />
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-magical-gold/20 hover:bg-magical-gold/30 text-magical-gold border border-magical-gold/40 py-3 rounded font-serif uppercase tracking-widest transition-all"
            >
              {loading ? 'Unlocking...' : 'Enter Archives'}
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-32 px-6 min-h-screen max-w-6xl mx-auto pb-20">
      <div className="flex justify-between items-center mb-10 border-b border-magical-gold/20 pb-4">
        <h1 className="font-serif text-4xl text-white">The Archives (CMS)</h1>
        <div className="flex gap-4">
             <button onClick={fetchData} className="text-magical-gold hover:text-white"><RefreshCw size={18}/></button>
             <button onClick={handleLogout} className="flex items-center gap-2 text-magical-rose hover:text-white transition-colors">
                <LogOut size={18} /> Logout
            </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-4 mb-8">
        {[
            { id: 'wonders', label: 'Wonders', icon: FileText },
            { id: 'curriculum', label: 'Curriculum', icon: FileText },
            { id: 'settings', label: 'Settings', icon: Settings },
            { id: 'newsletter', label: 'Subscribers', icon: Users }
        ].map(tab => (
            <button 
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`
                    px-6 py-2 rounded border font-serif tracking-widest transition-all flex items-center gap-2
                    ${activeTab === tab.id ? 'bg-magical-gold text-magical-950 border-magical-gold' : 'text-magical-gold border-magical-gold/30 hover:bg-magical-gold/10'}
                `}
            >
                <tab.icon size={16} /> {tab.label}
            </button>
        ))}
      </div>

      {/* WONDERS EDITOR */}
      {activeTab === 'wonders' && (
        <div className="grid lg:grid-cols-3 gap-8 animate-fadeIn">
            {/* Form */}
            <div className="lg:col-span-1 bg-magical-900/50 p-6 rounded border border-magical-gold/20 h-fit">
                <h3 className="font-serif text-xl text-white mb-4 flex items-center gap-2"><Plus size={18}/> New Wonder</h3>
                <div className="space-y-4">
                    <input className="cms-input" placeholder="Title" value={newArticle.title} onChange={e => setNewArticle({...newArticle, title: e.target.value})} />
                    <input className="cms-input" placeholder="Date (e.g. October 12, 2023)" value={newArticle.date} onChange={e => setNewArticle({...newArticle, date: e.target.value})} />
                    <input className="cms-input" placeholder="Category" value={newArticle.category} onChange={e => setNewArticle({...newArticle, category: e.target.value})} />
                    <textarea className="cms-input h-20" placeholder="Short Snippet" value={newArticle.snippet} onChange={e => setNewArticle({...newArticle, snippet: e.target.value})} />
                    <textarea className="cms-input h-40" placeholder="Full Article Text" value={newArticle.full_text} onChange={e => setNewArticle({...newArticle, full_text: e.target.value})} />
                    <button onClick={addWonder} className="cms-btn w-full flex justify-center items-center gap-2"><Save size={16}/> Publish Wonder</button>
                </div>
            </div>

            {/* List */}
            <div className="lg:col-span-2 space-y-4">
                {articles.map(art => (
                    <div key={art.id} className="bg-magical-950/60 p-4 rounded border border-magical-gold/10 flex justify-between items-start hover:border-magical-gold/40 transition-colors">
                        <div>
                            <h4 className="font-serif text-lg text-magical-gold">{art.title}</h4>
                            <p className="text-xs text-magical-silver/60 uppercase tracking-widest mb-2">{art.date} | {art.category}</p>
                            <p className="text-sm text-magical-lavender/80 line-clamp-2">{art.snippet}</p>
                        </div>
                        <button onClick={() => deleteWonder(art.id)} className="text-magical-rose hover:text-red-500 p-2"><Trash2 size={18} /></button>
                    </div>
                ))}
            </div>
        </div>
      )}

      {/* CURRICULUM EDITOR */}
      {activeTab === 'curriculum' && (
        <div className="grid lg:grid-cols-3 gap-8 animate-fadeIn">
            <div className="lg:col-span-1 bg-magical-900/50 p-6 rounded border border-magical-gold/20 h-fit">
                <h3 className="font-serif text-xl text-white mb-4 flex items-center gap-2"><Plus size={18}/> Add Grade</h3>
                <div className="space-y-4">
                    <div className="flex gap-2">
                        <input type="number" className="cms-input w-20" placeholder="Gr" value={newCurriculum.grade} onChange={e => setNewCurriculum({...newCurriculum, grade: parseInt(e.target.value)})} />
                        <input className="cms-input flex-1" placeholder="Play Name" value={newCurriculum.play} onChange={e => setNewCurriculum({...newCurriculum, play: e.target.value})} />
                    </div>
                    <input className="cms-input" placeholder="Planet" value={newCurriculum.planet} onChange={e => setNewCurriculum({...newCurriculum, planet: e.target.value})} />
                    <input className="cms-input" placeholder="Theme" value={newCurriculum.theme} onChange={e => setNewCurriculum({...newCurriculum, theme: e.target.value})} />
                    <textarea className="cms-input h-32" placeholder="Description" value={newCurriculum.description} onChange={e => setNewCurriculum({...newCurriculum, description: e.target.value})} />
                    <button onClick={addCurriculum} className="cms-btn w-full flex justify-center items-center gap-2"><Save size={16}/> Add to Curriculum</button>
                </div>
            </div>

             <div className="lg:col-span-2 space-y-4">
                {curriculum.map(item => (
                    <div key={item.id} className="bg-magical-950/60 p-4 rounded border border-magical-gold/10 flex justify-between items-start hover:border-magical-gold/40 transition-colors">
                        <div>
                            <div className="flex items-baseline gap-2 mb-1">
                                <span className="bg-magical-gold/20 text-magical-gold text-xs px-2 py-0.5 rounded border border-magical-gold/30">Grade {item.grade}</span>
                                <h4 className="font-serif text-lg text-white">{item.play}</h4>
                            </div>
                            <p className="text-xs text-magical-silver/60 uppercase tracking-widest mb-1">{item.planet} | {item.theme}</p>
                            <p className="text-sm text-magical-lavender/80">{item.description}</p>
                        </div>
                        <button onClick={() => deleteCurriculum(item.id)} className="text-magical-rose hover:text-red-500 p-2"><Trash2 size={18} /></button>
                    </div>
                ))}
            </div>
        </div>
      )}

      {/* SETTINGS EDITOR */}
      {activeTab === 'settings' && (
          <div className="max-w-2xl mx-auto bg-magical-900/50 p-8 rounded border border-magical-gold/20 animate-fadeIn">
              <h3 className="font-serif text-xl text-white mb-6">Configuration</h3>
              <div className="space-y-6">
                  
                  <div className="space-y-2">
                      <h4 className="text-magical-gold text-sm uppercase tracking-widest border-b border-magical-gold/10 pb-2">Email Configuration</h4>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-xs text-magical-silver/60 mb-1">SMTP Host</label>
                            <input className="cms-input" value={settings['smtp_host'] || ''} onChange={e => updateSetting('smtp_host', e.target.value)} placeholder="smtp.example.com" />
                        </div>
                        <div>
                            <label className="block text-xs text-magical-silver/60 mb-1">SMTP Port</label>
                            <input className="cms-input" value={settings['smtp_port'] || ''} onChange={e => updateSetting('smtp_port', e.target.value)} placeholder="587" />
                        </div>
                         <div>
                            <label className="block text-xs text-magical-silver/60 mb-1">SMTP User</label>
                            <input className="cms-input" value={settings['smtp_user'] || ''} onChange={e => updateSetting('smtp_user', e.target.value)} placeholder="user@example.com" />
                        </div>
                         <div>
                            <label className="block text-xs text-magical-silver/60 mb-1">SMTP Password</label>
                            <input className="cms-input" type="password" value={settings['smtp_pass'] || ''} onChange={e => updateSetting('smtp_pass', e.target.value)} placeholder="********" />
                        </div>
                         <div className="col-span-2">
                            <label className="block text-xs text-magical-silver/60 mb-1">Sender Email</label>
                            <input className="cms-input" value={settings['sender_email'] || ''} onChange={e => updateSetting('sender_email', e.target.value)} placeholder="noreply@speareandstar.com" />
                        </div>
                      </div>
                  </div>

                  <div className="space-y-2">
                      <h4 className="text-magical-gold text-sm uppercase tracking-widest border-b border-magical-gold/10 pb-2">General</h4>
                       <div>
                            <label className="block text-xs text-magical-silver/60 mb-1">Waitlist Message</label>
                            <input className="cms-input" value={settings['waitlist_msg'] || ''} onChange={e => updateSetting('waitlist_msg', e.target.value)} />
                        </div>
                  </div>

                  <button onClick={saveSettings} className="cms-btn w-full flex justify-center items-center gap-2 mt-8"><Save size={16}/> Save Configuration</button>
              </div>
          </div>
      )}

      {/* NEWSLETTER EDITOR */}
      {activeTab === 'newsletter' && (
          <div className="animate-fadeIn">
             <div className="flex justify-between items-center mb-6 bg-magical-900/50 p-4 rounded border border-magical-gold/10">
                 <div>
                    <h3 className="font-serif text-xl text-white">Subscribers</h3>
                    <p className="text-sm text-magical-silver/60">Total Souls: {subscribers.length}</p>
                 </div>
                 <button onClick={exportSubscribers} className="cms-btn flex items-center gap-2"><Download size={16}/> Export CSV</button>
             </div>

             <div className="bg-magical-900/30 rounded border border-magical-gold/10 overflow-hidden">
                <table className="w-full text-left text-sm text-magical-lavender">
                    <thead className="bg-magical-950 text-magical-gold uppercase tracking-widest text-xs">
                        <tr>
                            <th className="p-4">ID</th>
                            <th className="p-4">Email</th>
                            <th className="p-4">Date Joined</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-magical-gold/10">
                        {subscribers.map(sub => (
                            <tr key={sub.id} className="hover:bg-magical-gold/5 transition-colors">
                                <td className="p-4 font-mono text-magical-silver/50">#{sub.id}</td>
                                <td className="p-4">{sub.email}</td>
                                <td className="p-4 text-magical-silver/60">{new Date(sub.created_at).toLocaleDateString()}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
                {subscribers.length === 0 && (
                    <div className="p-8 text-center text-magical-silver/50 italic">No subscribers yet.</div>
                )}
             </div>
          </div>
      )}

      <style>{`
        .cms-input {
            width: 100%;
            background: rgba(0,0,0,0.3);
            border: 1px solid rgba(212, 175, 55, 0.3);
            padding: 10px;
            color: white;
            border-radius: 4px;
            font-family: 'Lato', sans-serif;
        }
        .cms-input:focus {
            outline: none;
            border-color: var(--color-magical-gold);
        }
        .cms-btn {
            background: rgba(212, 175, 55, 0.1);
            border: 1px solid rgba(212, 175, 55, 0.4);
            color: var(--color-magical-gold);
            padding: 10px;
            border-radius: 4px;
            text-transform: uppercase;
            letter-spacing: 1px;
            font-family: 'New Rocker', cursive;
            transition: all 0.3s;
        }
        .cms-btn:hover {
            background: rgba(212, 175, 55, 0.3);
        }
      `}</style>
    </div>
  );
};

export default Admin;