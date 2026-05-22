'use client';

import { useState, useEffect, useCallback } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Switch } from '@/components/ui/switch';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from '@/components/ui/table';
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogDescription,
} from '@/components/ui/dialog';
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Separator } from '@/components/ui/separator';
import { ScrollArea } from '@/components/ui/scroll-area';
import {
  LayoutDashboard, Users, FileText, Briefcase, LogOut, Plus, Download,
  Eye, Edit, Trash2, Save, X, TrendingUp, Calendar, Target, BarChart3,
  ChevronRight, Send, ArrowLeft, ArrowUpRight, Clock, Activity,
} from 'lucide-react';
import AdminLoginPage from './AdminLoginPage';

const LEAD_STATUSES = [
  'Nouveau', 'Contacté', 'Qualifié', 'Audit planifié', 'Client', 'Refusé',
];

const STATUS_COLORS: Record<string, string> = {
  'Nouveau': 'bg-blue-500/20 text-blue-400 border-blue-500/30',
  'Contacté': 'bg-amber-500/20 text-amber-400 border-amber-500/30',
  'Qualifié': 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30',
  'Audit planifié': 'bg-purple-500/20 text-purple-400 border-purple-500/30',
  'Client': 'bg-[#C9A96E]/20 text-[#C9A96E] border-[#C9A96E]/30',
  'Refusé': 'bg-red-500/20 text-red-400 border-red-500/30',
};

const BLOG_CATEGORIES = ['Fiscalité', 'Holding', 'International', 'Entrepreneuriat', 'Conformité', 'Banking', 'Business strategy'];

// Types
interface Lead {
  id: string;
  createdAt: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string | null;
  country: string | null;
  currentStatus: string | null;
  businessActivity: string | null;
  revenueRange: string | null;
  countriesOfOperation: string | null;
  objectives: string;
  timeline: string | null;
  budgetRange: string | null;
  message: string | null;
  status: string;
  source: string;
  notes: LeadNote[];
}

interface LeadNote {
  id: string;
  createdAt: string;
  content: string;
  leadId: string;
}

interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string | null;
  content: string;
  category: string;
  coverImage: string | null;
  published: boolean;
  createdAt: string;
  updatedAt: string;
}

interface CaseStudy {
  id: string;
  slug: string;
  title: string;
  summary: string | null;
  initialSituation: string;
  objective: string;
  strategy: string;
  structureImplemented: string;
  result: string;
  complianceNote: string;
  published: boolean;
  createdAt: string;
  updatedAt: string;
}

interface DashboardStats {
  totalLeads: number;
  leadsThisMonth: number;
  conversionRate: number;
  leadsByStatus: { status: string; count: number }[];
  mostCommonObjectives: { name: string; count: number }[];
  recentLeads: Lead[];
}

// ============ HELPERS ============
function formatRelativeTime(dateStr: string): string {
  const date = new Date(dateStr);
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffMins = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMs / 3600000);
  const diffDays = Math.floor(diffMs / 86400000);

  if (diffMins < 1) return "À l'instant";
  if (diffMins < 60) return `Il y a ${diffMins} min`;
  if (diffHours < 24) return `Il y a ${diffHours}h`;
  if (diffDays < 7) return `Il y a ${diffDays}j`;
  return date.toLocaleDateString('fr-FR');
}

// ============ ADMIN DASHBOARD ============
export default function AdminDashboard() {
  const [activeSection, setActiveSection] = useState('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [leads, setLeads] = useState<Lead[]>([]);
  const [blogPosts, setBlogPosts] = useState<BlogPost[]>([]);
  const [caseStudies, setCaseStudies] = useState<CaseStudy[]>([]);
  const [selectedLead, setSelectedLead] = useState<Lead | null>(null);
  const [leadDetailOpen, setLeadDetailOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [leadFilter, setLeadFilter] = useState('all');

  // Blog form state
  const [blogDialogOpen, setBlogDialogOpen] = useState(false);
  const [editingBlog, setEditingBlog] = useState<BlogPost | null>(null);
  const [blogForm, setBlogForm] = useState({ slug: '', title: '', excerpt: '', content: '', category: 'Fiscalité', published: false });

  // Case study form state
  const [csDialogOpen, setCsDialogOpen] = useState(false);
  const [editingCs, setEditingCs] = useState<CaseStudy | null>(null);
  const [csForm, setCsForm] = useState({
    slug: '', title: '', summary: '', initialSituation: '', objective: '',
    strategy: '', structureImplemented: '', result: '', complianceNote: '', published: false,
  });

  // Note form state
  const [noteContent, setNoteContent] = useState('');

  // Server-side auth check via httpOnly cookie
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [authChecked, setAuthChecked] = useState(false);

  useEffect(() => {
    fetch('/api/auth/admin-check', { credentials: 'include' })
      .then(res => {
        setIsAuthenticated(res.ok);
        setAuthChecked(true);
      })
      .catch(() => {
        setIsAuthenticated(false);
        setAuthChecked(true);
      });
  }, []);

  const fetchStats = useCallback(async () => {
    try {
      const res = await fetch('/api/admin/stats', { credentials: 'include' });
      const data = await res.json();
      setStats(data);
    } catch (err) {
      console.error('Error fetching stats:', err);
    }
  }, []);

  const fetchLeads = useCallback(async (status = 'all') => {
    try {
      const params = new URLSearchParams();
      if (status !== 'all') params.set('status', status);
      const res = await fetch(`/api/admin/leads?${params}`, { credentials: 'include' });
      const data = await res.json();
      setLeads(data.leads || []);
    } catch (err) {
      console.error('Error fetching leads:', err);
    }
  }, []);

  const fetchBlogPosts = useCallback(async () => {
    try {
      const res = await fetch('/api/admin/blog', { credentials: 'include', credentials: 'include' });
      const data = await res.json();
      setBlogPosts(data.posts || []);
    } catch (err) {
      console.error('Error fetching blog posts:', err);
    }
  }, []);

  const fetchCaseStudies = useCallback(async () => {
    try {
      const res = await fetch('/api/admin/case-studies', { credentials: 'include', credentials: 'include' });
      const data = await res.json();
      setCaseStudies(data.studies || []);
    } catch (err) {
      console.error('Error fetching case studies:', err);
    }
  }, []);

  const fetchLeadDetail = useCallback(async (id: string) => {
    try {
      const res = await fetch(`/api/admin/leads?action=detail&leadId=${id}`, { credentials: 'include' });
      const data = await res.json();
      setSelectedLead(data.lead);
      setLeadDetailOpen(true);
      setNoteContent('');
    } catch (err) {
      console.error('Error fetching lead detail:', err);
    }
  }, []);

  useEffect(() => {
    if (isAuthenticated) {
      const loadInitialData = async () => {
        setLoading(true);
        await Promise.all([fetchStats(), fetchLeads(), fetchBlogPosts(), fetchCaseStudies()]);
        setLoading(false);
      };
      loadInitialData();
    }
  }, [isAuthenticated, fetchStats, fetchLeads, fetchBlogPosts, fetchCaseStudies]);

  const handleSectionChange = (section: string) => {
    setActiveSection(section);
    setSidebarOpen(false);
    if (section === 'leads') fetchLeads(leadFilter);
    if (section === 'blog') fetchBlogPosts();
    if (section === 'case-studies') fetchCaseStudies();
    if (section === 'dashboard') fetchStats();
  };

  const handleLogout = async () => {
    try {
      await fetch('/api/auth/admin-logout', { method: 'POST', credentials: 'include' });
    } catch { /* ignore */ }
    setIsAuthenticated(false);
    window.location.hash = 'admin-login';
  };

  const handleLeadStatusChange = async (id: string, newStatus: string) => {
    try {
      await fetch('/api/admin/leads', { credentials: 'include',
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, status: newStatus }),
      });
      fetchLeads(leadFilter);
      fetchStats();
      if (selectedLead && selectedLead.id === id) {
        fetchLeadDetail(id);
      }
    } catch (err) {
      console.error('Error updating lead status:', err);
    }
  };

  const handleAddNote = async () => {
    if (!selectedLead || !noteContent.trim()) return;
    try {
      await fetch('/api/admin/leads?action=add-note', { credentials: 'include',
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ leadId: selectedLead.id, content: noteContent.trim() }),
      });
      setNoteContent('');
      fetchLeadDetail(selectedLead.id);
    } catch (err) {
      console.error('Error adding note:', err);
    }
  };

  const exportLeadsCSV = () => {
    const headers = ['Date', 'Prénom', 'Nom', 'Email', 'Téléphone', 'Pays', 'Statut actuel', 'Activité', 'CA', 'Objectifs', 'Timeline', 'Budget', 'Statut lead'];
    const rows = leads.map(l => {
      let objectives = '[]';
      try { objectives = l.objectives; } catch { /* keep default */ }
      try { const parsed = JSON.parse(objectives); objectives = parsed.join('; '); } catch { /* keep as is */ }
      return [
        new Date(l.createdAt).toLocaleDateString('fr-FR'),
        l.firstName, l.lastName, l.email, l.phone || '', l.country || '',
        l.currentStatus || '', l.businessActivity || '', l.revenueRange || '',
        objectives, l.timeline || '', l.budgetRange || '', l.status,
      ];
    });

    const csvContent = [headers, ...rows].map(r => r.map(c => `"${String(c).replace(/"/g, '""')}"`).join(',')).join('\n');
    const blob = new Blob(['\uFEFF' + csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `leads_optimise_${new Date().toISOString().slice(0, 10)}.csv`;
    link.click();
  };

  // Blog CRUD handlers
  const openBlogForm = (post?: BlogPost) => {
    if (post) {
      setEditingBlog(post);
      setBlogForm({
        slug: post.slug, title: post.title, excerpt: post.excerpt || '',
        content: post.content, category: post.category, published: post.published,
      });
    } else {
      setEditingBlog(null);
      setBlogForm({ slug: '', title: '', excerpt: '', content: '', category: 'Fiscalité', published: false });
    }
    setBlogDialogOpen(true);
  };

  const saveBlogPost = async () => {
    try {
      if (editingBlog) {
        await fetch('/api/admin/blog', { credentials: 'include',
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ id: editingBlog.id, ...blogForm }),
        });
      } else {
        await fetch('/api/admin/blog', { credentials: 'include',
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(blogForm),
        });
      }
      setBlogDialogOpen(false);
      fetchBlogPosts();
    } catch (err) {
      console.error('Error saving blog post:', err);
    }
  };

  const deleteBlogPost = async (id: string) => {
    if (!confirm('Supprimer cet article ?')) return;
    try {
      await fetch(`/api/admin/blog?id=${id}`, { method: 'DELETE' });
      fetchBlogPosts();
    } catch (err) {
      console.error('Error deleting blog post:', err);
    }
  };

  // Case Study CRUD handlers
  const openCsForm = (cs?: CaseStudy) => {
    if (cs) {
      setEditingCs(cs);
      setCsForm({
        slug: cs.slug, title: cs.title, summary: cs.summary || '',
        initialSituation: cs.initialSituation, objective: cs.objective,
        strategy: cs.strategy, structureImplemented: cs.structureImplemented,
        result: cs.result, complianceNote: cs.complianceNote, published: cs.published,
      });
    } else {
      setEditingCs(null);
      setCsForm({
        slug: '', title: '', summary: '', initialSituation: '', objective: '',
        strategy: '', structureImplemented: '', result: '', complianceNote: '', published: false,
      });
    }
    setCsDialogOpen(true);
  };

  const saveCaseStudy = async () => {
    try {
      if (editingCs) {
        await fetch('/api/admin/case-studies', { credentials: 'include',
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ id: editingCs.id, ...csForm }),
        });
      } else {
        await fetch('/api/admin/case-studies', { credentials: 'include',
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(csForm),
        });
      }
      setCsDialogOpen(false);
      fetchCaseStudies();
    } catch (err) {
      console.error('Error saving case study:', err);
    }
  };

  const deleteCaseStudy = async (id: string) => {
    if (!confirm('Supprimer cette étude de cas ?')) return;
    try {
      await fetch(`/api/admin/case-studies?id=${id}`, { method: 'DELETE' });
      fetchCaseStudies();
    } catch (err) {
      console.error('Error deleting case study:', err);
    }
  };

  // Waiting for auth check
  if (!authChecked) {
    return (
      <div className="min-h-screen bg-[#1a1a1a] flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <svg className="animate-spin h-8 w-8 text-[#C9A96E]" viewBox="0 0 24 24" aria-label="Chargement">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
          </svg>
          <p className="text-zinc-500 text-sm">Vérification de la session...</p>
        </div>
      </div>
    );
  }

  // Render login if not authenticated
  if (!isAuthenticated) {
    return <AdminLoginPage />;
  }

  const sidebarItems = [
    { id: 'dashboard', label: 'Tableau de bord', icon: LayoutDashboard },
    { id: 'leads', label: 'Leads (Prospects)', icon: Users },
    { id: 'blog', label: 'Blog', icon: FileText },
    { id: 'case-studies', label: 'Études de cas', icon: Briefcase },
  ];

  return (
    <div className="min-h-screen bg-[#1a1a1a] flex">
      {/* Mobile overlay */}
      {sidebarOpen && (
        <div className="fixed inset-0 bg-black/60 z-40 lg:hidden" onClick={() => setSidebarOpen(false)} />
      )}

      {/* Sidebar */}
      <aside className={`fixed lg:static inset-y-0 left-0 z-50 w-64 bg-[#161616] border-r border-zinc-800 flex flex-col transition-transform duration-300 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}`}>
        {/* Gold accent line at top */}
        <div className="h-[2px] bg-gradient-to-r from-[#C9A96E] via-[#E9D5A0] to-[#C9A96E]" />

        {/* Logo */}
        <div className="p-6 border-b border-zinc-800">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-[#C9A96E]/10 border border-[#C9A96E]/30 flex items-center justify-center">
              <span className="font-serif text-sm font-bold text-[#C9A96E]">O</span>
            </div>
            <div>
              <h1 className="text-lg font-light text-white tracking-wide">
                OPTIMISE <span className="text-[#C9A96E] font-medium">Strategy</span>
              </h1>
              <p className="text-[10px] text-zinc-500 tracking-[0.2em] uppercase">Administration</p>
            </div>
          </div>
        </div>

        <nav className="flex-1 p-4 space-y-1">
          {sidebarItems.map(item => {
            const Icon = item.icon;
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleSectionChange(item.id)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-all duration-200 ${
                  isActive
                    ? 'bg-[#C9A96E]/10 text-[#C9A96E] border border-[#C9A96E]/20 border-l-2 border-l-[#C9A96E]'
                    : 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800/50 border border-transparent border-l-2 border-l-transparent'
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? 'text-[#C9A96E]' : ''}`} />
                <span className={isActive ? 'font-medium' : ''}>{item.label}</span>
                {isActive && <ChevronRight className="w-3 h-3 ml-auto" />}
              </button>
            );
          })}
        </nav>

        <div className="p-4 border-t border-zinc-800">
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-zinc-500 hover:text-red-400 hover:bg-red-500/10 transition-all duration-200"
          >
            <LogOut className="w-4 h-4" />
            Déconnexion
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 min-w-0">
        {/* Top bar */}
        <header className="sticky top-0 z-30 bg-[#1a1a1a]/80 backdrop-blur-sm border-b border-zinc-800 px-4 lg:px-8 py-4">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-2 text-zinc-400 hover:text-white rounded-lg hover:bg-zinc-800"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
            <h2 className="text-lg font-medium text-white">
              {sidebarItems.find(i => i.id === activeSection)?.label || 'Tableau de bord'}
            </h2>
          </div>
        </header>

        <div className="p-4 lg:p-8">
          {loading ? (
            <div className="flex items-center justify-center h-96">
              <div className="flex flex-col items-center gap-3">
                <svg className="animate-spin h-8 w-8 text-[#C9A96E]" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                </svg>
                <span className="text-zinc-500 text-sm">Chargement...</span>
              </div>
            </div>
          ) : (
            <>
              {/* Dashboard Section */}
              {activeSection === 'dashboard' && stats && (
                <div className="space-y-8">
                  {/* Stats Cards */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
                    <StatCard
                      title="Total leads"
                      value={stats.totalLeads}
                      icon={<Users className="w-5 h-5" />}
                      color="#C9A96E"
                    />
                    <StatCard
                      title="Leads ce mois"
                      value={stats.leadsThisMonth}
                      icon={<Calendar className="w-5 h-5" />}
                      color="#4ADE80"
                    />
                    <StatCard
                      title="Taux de conversion"
                      value={`${stats.conversionRate}%`}
                      icon={<TrendingUp className="w-5 h-5" />}
                      color="#818CF8"
                    />
                    <StatCard
                      title="Top objectifs"
                      value={stats.mostCommonObjectives.length > 0 ? stats.mostCommonObjectives[0].name : '—'}
                      icon={<Target className="w-5 h-5" />}
                      color="#FB923C"
                      subtitle={stats.mostCommonObjectives.length > 0 ? `${stats.mostCommonObjectives[0].count} sélections` : ''}
                    />
                  </div>

                  {/* Pipeline & Objectives */}
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {/* Status Pipeline */}
                    <Card className="bg-[#222222] border-zinc-800">
                      <CardHeader>
                        <CardTitle className="text-white flex items-center gap-2">
                          <BarChart3 className="w-4 h-4 text-[#C9A96E]" />
                          Pipeline des leads
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-3">
                          {LEAD_STATUSES.map(status => {
                            const entry = stats.leadsByStatus.find(s => s.status === status);
                            const count = entry?.count || 0;
                            const pct = stats.totalLeads > 0 ? (count / stats.totalLeads) * 100 : 0;
                            return (
                              <div key={status} className="flex items-center gap-3">
                                <div className="w-28 text-xs text-zinc-400 truncate">{status}</div>
                                <div className="flex-1 h-6 bg-zinc-800 rounded-full overflow-hidden">
                                  <div
                                    className="h-full rounded-full transition-all duration-700 ease-out"
                                    style={{
                                      width: `${Math.max(pct, 2)}%`,
                                      backgroundColor: status === 'Client' ? '#C9A96E' : status === 'Refusé' ? '#EF4444' : '#4ADE80',
                                    }}
                                  />
                                </div>
                                <div className="w-8 text-xs text-zinc-400 text-right">{count}</div>
                              </div>
                            );
                          })}
                        </div>
                      </CardContent>
                    </Card>

                    {/* Most Common Objectives */}
                    <Card className="bg-[#222222] border-zinc-800">
                      <CardHeader>
                        <CardTitle className="text-white flex items-center gap-2">
                          <Target className="w-4 h-4 text-[#C9A96E]" />
                          Objectifs les plus sélectionnés
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        {stats.mostCommonObjectives.length === 0 ? (
                          <p className="text-zinc-500 text-sm">Aucune donnée disponible</p>
                        ) : (
                          <div className="space-y-3">
                            {stats.mostCommonObjectives.map((obj, idx) => (
                              <div key={obj.name} className="flex items-center gap-3">
                                <div className="w-6 text-xs text-zinc-600 text-right">{idx + 1}</div>
                                <div className="flex-1 text-sm text-zinc-300">{obj.name}</div>
                                <Badge variant="outline" className="text-zinc-400 border-zinc-700 text-xs">
                                  {obj.count}
                                </Badge>
                              </div>
                            ))}
                          </div>
                        )}
                      </CardContent>
                    </Card>
                  </div>

                  {/* Recent Leads */}
                  <Card className="bg-[#222222] border-zinc-800">
                    <CardHeader>
                      <div className="flex items-center justify-between">
                        <CardTitle className="text-white flex items-center gap-2">
                          <Users className="w-4 h-4 text-[#C9A96E]" />
                          Leads récents
                        </CardTitle>
                        <Button variant="ghost" size="sm" className="text-[#C9A96E] hover:text-[#C9A96E] hover:bg-[#C9A96E]/10" onClick={() => handleSectionChange('leads')}>
                          Voir tout <ChevronRight className="w-3 h-3 ml-1" />
                        </Button>
                      </div>
                    </CardHeader>
                    <CardContent>
                      {stats.recentLeads.length === 0 ? (
                        <p className="text-zinc-500 text-sm py-8 text-center">Aucun lead pour le moment</p>
                      ) : (
                        <Table>
                          <TableHeader>
                            <TableRow className="border-zinc-800 hover:bg-transparent">
                              <TableHead className="text-zinc-500">Date</TableHead>
                              <TableHead className="text-zinc-500">Nom</TableHead>
                              <TableHead className="text-zinc-500">Email</TableHead>
                              <TableHead className="text-zinc-500">Statut</TableHead>
                            </TableRow>
                          </TableHeader>
                          <TableBody>
                            {stats.recentLeads.map(lead => (
                              <TableRow key={lead.id} className="border-zinc-800 hover:bg-zinc-800/30 cursor-pointer" onClick={() => fetchLeadDetail(lead.id)}>
                                <TableCell className="text-zinc-300 text-xs">
                                  {new Date(lead.createdAt).toLocaleDateString('fr-FR')}
                                </TableCell>
                                <TableCell className="text-white font-medium">{lead.firstName} {lead.lastName}</TableCell>
                                <TableCell className="text-zinc-400">{lead.email}</TableCell>
                                <TableCell>
                                  <Badge variant="outline" className={STATUS_COLORS[lead.status] || 'border-zinc-700 text-zinc-400'}>
                                    {lead.status}
                                  </Badge>
                                </TableCell>
                              </TableRow>
                            ))}
                          </TableBody>
                        </Table>
                      )}
                    </CardContent>
                  </Card>

                  {/* Dernières activités (Recent Activity) */}
                  <Card className="bg-[#222222] border-zinc-800">
                    <CardHeader>
                      <CardTitle className="text-white flex items-center gap-2">
                        <Activity className="w-4 h-4 text-[#C9A96E]" />
                        Dernières activités
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      {stats.recentLeads.length === 0 ? (
                        <p className="text-zinc-500 text-sm py-8 text-center">Aucune activité récente</p>
                      ) : (
                        <div className="space-y-3">
                          {stats.recentLeads.slice(0, 5).map(lead => (
                            <div key={lead.id} className="flex items-start gap-3 group">
                              <div className="flex flex-col items-center mt-1">
                                <div className={`w-2.5 h-2.5 rounded-full flex-shrink-0 ${
                                  lead.status === 'Client' ? 'bg-[#C9A96E]' :
                                  lead.status === 'Nouveau' ? 'bg-blue-400' :
                                  lead.status === 'Refusé' ? 'bg-red-400' :
                                  'bg-emerald-400'
                                }`} />
                                <div className="w-px h-8 bg-zinc-800 mt-1" />
                              </div>
                              <div className="flex-1 min-w-0 -mt-0.5">
                                <p className="text-sm text-zinc-300 group-hover:text-white transition-colors">
                                  <span className="font-medium">{lead.firstName} {lead.lastName}</span>
                                  <span className="text-zinc-500"> — </span>
                                  <span className="text-zinc-400">{lead.status}</span>
                                </p>
                                <div className="flex items-center gap-2 mt-1">
                                  <Clock className="w-3 h-3 text-zinc-600" />
                                  <span className="text-[11px] text-zinc-500">
                                    {formatRelativeTime(lead.createdAt)}
                                  </span>
                                  <span className="text-[11px] text-zinc-600">•</span>
                                  <span className="text-[11px] text-zinc-500">{lead.email}</span>
                                </div>
                              </div>
                              <Button variant="ghost" size="icon" className="h-7 w-7 text-zinc-600 hover:text-[#C9A96E] hover:bg-[#C9A96E]/10 opacity-0 group-hover:opacity-100 transition-opacity" onClick={() => fetchLeadDetail(lead.id)}>
                                <ArrowUpRight className="w-3.5 h-3.5" />
                              </Button>
                            </div>
                          ))}
                        </div>
                      )}
                    </CardContent>
                  </Card>
                </div>
              )}

              {/* Leads Section */}
              {activeSection === 'leads' && (
                <div className="space-y-6">
                  <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
                    <div className="flex items-center gap-3">
                      <Select value={leadFilter} onValueChange={(v) => { setLeadFilter(v); fetchLeads(v); }}>
                        <SelectTrigger className="w-44 bg-[#222222] border-zinc-700 text-white">
                          <SelectValue placeholder="Filtrer par statut" />
                        </SelectTrigger>
                        <SelectContent className="bg-[#222222] border-zinc-700">
                          <SelectItem value="all">Tous les statuts</SelectItem>
                          {LEAD_STATUSES.map(s => (
                            <SelectItem key={s} value={s}>{s}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <span className="text-sm text-zinc-500">{leads.length} leads</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Button variant="outline" size="sm" className="border-[#C9A96E]/30 text-[#C9A96E] hover:bg-[#C9A96E]/10" onClick={exportLeadsCSV}>
                        <Download className="w-4 h-4 mr-1" /> Exporter CSV
                      </Button>
                      <span className="text-xs text-zinc-600 hidden sm:block">Exporte tous les leads filtrés en CSV</span>
                    </div>
                  </div>

                  {/* Pipeline visualization */}
                  <div className="flex gap-2 overflow-x-auto pb-2">
                    {LEAD_STATUSES.map(status => {
                      const count = leads.filter(l => l.status === status).length;
                      return (
                        <div
                          key={status}
                          className={`flex-shrink-0 px-4 py-3 rounded-lg border text-center min-w-[100px] ${
                            leadFilter === status ? 'border-[#C9A96E]/50 bg-[#C9A96E]/5' : 'border-zinc-800 bg-[#222222]'
                          }`}
                        >
                          <div className="text-xl font-bold text-white">{count}</div>
                          <div className="text-xs text-zinc-500 mt-1">{status}</div>
                        </div>
                      );
                    })}
                  </div>

                  {/* Leads Table */}
                  <Card className="bg-[#222222] border-zinc-800">
                    <CardContent className="p-0">
                      <ScrollArea className="max-h-[600px]">
                        <Table>
                          <TableHeader>
                            <TableRow className="border-zinc-800 hover:bg-transparent">
                              <TableHead className="text-zinc-500">Date</TableHead>
                              <TableHead className="text-zinc-500">Nom</TableHead>
                              <TableHead className="text-zinc-500 hidden md:table-cell">Email</TableHead>
                              <TableHead className="text-zinc-500">Statut</TableHead>
                              <TableHead className="text-zinc-500 hidden lg:table-cell">Objectifs</TableHead>
                              <TableHead className="text-zinc-500 text-right">Actions</TableHead>
                            </TableRow>
                          </TableHeader>
                          <TableBody>
                            {leads.length === 0 ? (
                              <TableRow className="border-zinc-800 hover:bg-transparent">
                                <TableCell colSpan={6} className="text-center text-zinc-500 py-12">
                                  Aucun lead trouvé
                                </TableCell>
                              </TableRow>
                            ) : (
                              leads.map((lead, idx) => {
                                let parsedObjectives: string[] = [];
                                try { parsedObjectives = JSON.parse(lead.objectives); } catch { /* empty */ }
                                return (
                                  <TableRow key={lead.id} className={`border-zinc-800 hover:bg-zinc-800/30 cursor-pointer ${idx % 2 === 0 ? 'bg-[#1e1e1e]' : 'bg-[#222222]'}`}>
                                    <TableCell className="text-zinc-400 text-xs">
                                      {new Date(lead.createdAt).toLocaleDateString('fr-FR')}
                                    </TableCell>
                                    <TableCell className="text-white font-medium whitespace-nowrap">
                                      {lead.firstName} {lead.lastName}
                                    </TableCell>
                                    <TableCell className="text-zinc-400 hidden md:table-cell">{lead.email}</TableCell>
                                    <TableCell>
                                      <Badge variant="outline" className={`text-[11px] px-2 py-0.5 ${STATUS_COLORS[lead.status] || 'border-zinc-700 text-zinc-400'}`}>
                                        {lead.status === 'Client' && <span className="mr-1">★</span>}
                                        {lead.status}
                                      </Badge>
                                    </TableCell>
                                    <TableCell className="hidden lg:table-cell">
                                      <div className="flex flex-wrap gap-1 max-w-[200px]">
                                        {parsedObjectives.slice(0, 2).map((obj, i) => (
                                          <Badge key={i} variant="outline" className="text-[10px] border-zinc-700 text-zinc-400">
                                            {obj.length > 20 ? obj.slice(0, 20) + '...' : obj}
                                          </Badge>
                                        ))}
                                        {parsedObjectives.length > 2 && (
                                          <Badge variant="outline" className="text-[10px] border-zinc-700 text-zinc-500">
                                            +{parsedObjectives.length - 2}
                                          </Badge>
                                        )}
                                      </div>
                                    </TableCell>
                                    <TableCell className="text-right">
                                      <div className="flex items-center justify-end gap-1">
                                        <Select value={lead.status} onValueChange={(v) => handleLeadStatusChange(lead.id, v)}>
                                          <SelectTrigger size="sm" className={`w-28 h-7 text-[10px] border-zinc-700 bg-[#1a1a1a] text-zinc-300 ${STATUS_COLORS[lead.status] || ''}`}>
                                            <SelectValue />
                                          </SelectTrigger>
                                          <SelectContent className="bg-[#2a2a2a] border-zinc-700">
                                            {LEAD_STATUSES.map(s => (
                                              <SelectItem key={s} value={s}>{s}</SelectItem>
                                            ))}
                                          </SelectContent>
                                        </Select>
                                        <Button variant="ghost" size="icon" className="h-7 w-7 text-zinc-400 hover:text-[#C9A96E] hover:bg-[#C9A96E]/10" onClick={() => fetchLeadDetail(lead.id)}>
                                          <Eye className="w-3.5 h-3.5" />
                                        </Button>
                                      </div>
                                    </TableCell>
                                  </TableRow>
                                );
                              })
                            )}
                          </TableBody>
                        </Table>
                      </ScrollArea>
                    </CardContent>
                  </Card>
                </div>
              )}

              {/* Blog Section */}
              {activeSection === 'blog' && (
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-zinc-500">{blogPosts.length} articles</span>
                    <Button size="sm" className="bg-[#C9A96E] hover:bg-[#B8964D] text-[#1a1a1a]" onClick={() => openBlogForm()}>
                      <Plus className="w-4 h-4 mr-1" /> Nouvel article
                    </Button>
                  </div>

                  <div className="space-y-3">
                    {blogPosts.map(post => (
                      <Card key={post.id} className="bg-[#222222] border-zinc-800 hover:border-zinc-700 transition-colors">
                        <CardContent className="p-4">
                          <div className="flex items-start justify-between gap-4">
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center gap-2 mb-1">
                                <h3 className="text-white font-medium truncate">{post.title}</h3>
                                <Badge variant={post.published ? 'default' : 'outline'} className={post.published ? 'bg-[#C9A96E]/20 text-[#C9A96E] border-[#C9A96E]/30' : 'border-zinc-700 text-zinc-500'}>
                                  {post.published ? 'Publié' : 'Brouillon'}
                                </Badge>
                              </div>
                              <p className="text-zinc-500 text-sm truncate">{post.slug}</p>
                              <div className="flex items-center gap-3 mt-2 text-xs text-zinc-600">
                                <span>{post.category}</span>
                                <span>•</span>
                                <span>{new Date(post.createdAt).toLocaleDateString('fr-FR')}</span>
                              </div>
                            </div>
                            <div className="flex items-center gap-1">
                              <Button variant="ghost" size="icon" className="h-8 w-8 text-zinc-400 hover:text-white" onClick={() => openBlogForm(post)}>
                                <Edit className="w-3.5 h-3.5" />
                              </Button>
                              <Button variant="ghost" size="icon" className="h-8 w-8 text-zinc-400 hover:text-red-400" onClick={() => deleteBlogPost(post.id)}>
                                <Trash2 className="w-3.5 h-3.5" />
                              </Button>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>
              )}

              {/* Case Studies Section */}
              {activeSection === 'case-studies' && (
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-zinc-500">{caseStudies.length} études de cas</span>
                    <Button size="sm" className="bg-[#C9A96E] hover:bg-[#B8964D] text-[#1a1a1a]" onClick={() => openCsForm()}>
                      <Plus className="w-4 h-4 mr-1" /> Nouvelle étude
                    </Button>
                  </div>

                  <div className="space-y-3">
                    {caseStudies.map(cs => (
                      <Card key={cs.id} className="bg-[#222222] border-zinc-800 hover:border-zinc-700 transition-colors">
                        <CardContent className="p-4">
                          <div className="flex items-start justify-between gap-4">
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center gap-2 mb-1">
                                <h3 className="text-white font-medium truncate">{cs.title}</h3>
                                <Badge variant={cs.published ? 'default' : 'outline'} className={cs.published ? 'bg-[#C9A96E]/20 text-[#C9A96E] border-[#C9A96E]/30' : 'border-zinc-700 text-zinc-500'}>
                                  {cs.published ? 'Publié' : 'Brouillon'}
                                </Badge>
                              </div>
                              <p className="text-zinc-500 text-sm line-clamp-1">{cs.summary}</p>
                              <div className="flex items-center gap-3 mt-2 text-xs text-zinc-600">
                                <span>{new Date(cs.createdAt).toLocaleDateString('fr-FR')}</span>
                              </div>
                            </div>
                            <div className="flex items-center gap-1">
                              <Button variant="ghost" size="icon" className="h-8 w-8 text-zinc-400 hover:text-white" onClick={() => openCsForm(cs)}>
                                <Edit className="w-3.5 h-3.5" />
                              </Button>
                              <Button variant="ghost" size="icon" className="h-8 w-8 text-zinc-400 hover:text-red-400" onClick={() => deleteCaseStudy(cs.id)}>
                                <Trash2 className="w-3.5 h-3.5" />
                              </Button>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </main>

      {/* Lead Detail Dialog */}
      <Dialog open={leadDetailOpen} onOpenChange={setLeadDetailOpen}>
        <DialogContent className="bg-[#222222] border-zinc-800 max-w-2xl max-h-[90vh] overflow-y-auto sm:max-w-2xl">
          <DialogHeader>
            <DialogTitle className="text-white flex items-center gap-2">
              <ArrowLeft className="w-4 h-4 text-zinc-500 cursor-pointer" onClick={() => setLeadDetailOpen(false)} />
              Détail du lead
            </DialogTitle>
            <DialogDescription className="text-zinc-500">
              {selectedLead && `${selectedLead.firstName} ${selectedLead.lastName}`}
            </DialogDescription>
          </DialogHeader>

          {selectedLead && (
            <div className="space-y-6">
              {/* Status change */}
              <div className="flex items-center gap-3">
                <Label className="text-zinc-400 text-sm w-20">Statut</Label>
                <Select value={selectedLead.status} onValueChange={(v) => handleLeadStatusChange(selectedLead.id, v)}>
                  <SelectTrigger className="w-48 bg-[#1a1a1a] border-zinc-700 text-white">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-[#2a2a2a] border-zinc-700">
                    {LEAD_STATUSES.map(s => (
                      <SelectItem key={s} value={s}>{s}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <Separator className="bg-zinc-800" />

              {/* Lead Info Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <InfoField label="Prénom" value={selectedLead.firstName} />
                <InfoField label="Nom" value={selectedLead.lastName} />
                <InfoField label="Email" value={selectedLead.email} />
                <InfoField label="Téléphone" value={selectedLead.phone} />
                <InfoField label="Pays" value={selectedLead.country} />
                <InfoField label="Statut actuel" value={selectedLead.currentStatus} />
                <InfoField label="Activité" value={selectedLead.businessActivity} />
                <InfoField label="CA" value={selectedLead.revenueRange} />
                <InfoField label="Pays d&apos;opération" value={selectedLead.countriesOfOperation} />
                <InfoField label="Timeline" value={selectedLead.timeline} />
                <InfoField label="Budget" value={selectedLead.budgetRange} />
                <InfoField label="Source" value={selectedLead.source} />
                <InfoField label="Date" value={new Date(selectedLead.createdAt).toLocaleString('fr-FR')} />
              </div>

              {/* Objectives */}
              <div>
                <Label className="text-zinc-400 text-sm">Objectifs</Label>
                <div className="flex flex-wrap gap-1.5 mt-2">
                  {(() => {
                    try {
                      const objs = JSON.parse(selectedLead.objectives);
                      return objs.map((obj: string, i: number) => (
                        <Badge key={i} variant="outline" className="border-[#C9A96E]/30 text-[#C9A96E]">{obj}</Badge>
                      ));
                    } catch {
                      return <span className="text-zinc-500 text-sm">Aucun objectif</span>;
                    }
                  })()}
                </div>
              </div>

              {/* Message */}
              {selectedLead.message && (
                <div>
                  <Label className="text-zinc-400 text-sm">Message</Label>
                  <p className="mt-2 text-sm text-zinc-300 bg-[#1a1a1a] rounded-lg p-4 border border-zinc-800">
                    {selectedLead.message}
                  </p>
                </div>
              )}

              <Separator className="bg-zinc-800" />

              {/* Notes */}
              <div>
                <Label className="text-zinc-400 text-sm">Notes ({selectedLead.notes?.length || 0})</Label>

                {/* Add note */}
                <div className="flex gap-2 mt-2">
                  <Textarea
                    value={noteContent}
                    onChange={e => setNoteContent(e.target.value)}
                    placeholder="Ajouter une note..."
                    className="flex-1 min-h-[60px] bg-[#1a1a1a] border-zinc-700 text-white placeholder:text-zinc-600 resize-none"
                    onKeyDown={e => {
                      if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) {
                        handleAddNote();
                      }
                    }}
                  />
                  <Button size="icon" className="h-auto bg-[#C9A96E] hover:bg-[#B8964D] text-[#1a1a1a] self-end" onClick={handleAddNote}>
                    <Send className="w-4 h-4" />
                  </Button>
                </div>

                {/* Notes list */}
                <div className="space-y-2 mt-3 max-h-48 overflow-y-auto">
                  {selectedLead.notes && selectedLead.notes.length > 0 ? (
                    selectedLead.notes.map(note => (
                      <div key={note.id} className="bg-[#1a1a1a] rounded-lg p-3 border border-zinc-800">
                        <p className="text-sm text-zinc-300">{note.content}</p>
                        <p className="text-[10px] text-zinc-600 mt-1">
                          {new Date(note.createdAt).toLocaleString('fr-FR')}
                        </p>
                      </div>
                    ))
                  ) : (
                    <p className="text-zinc-600 text-xs text-center py-4">Aucune note</p>
                  )}
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Blog Form Dialog */}
      <Dialog open={blogDialogOpen} onOpenChange={setBlogDialogOpen}>
        <DialogContent className="bg-[#222222] border-zinc-800 max-w-2xl max-h-[90vh] overflow-y-auto sm:max-w-2xl">
          <DialogHeader>
            <DialogTitle className="text-white">
              {editingBlog ? 'Modifier l\'article' : 'Nouvel article'}
            </DialogTitle>
            <DialogDescription className="text-zinc-500">
              {editingBlog ? 'Modifiez les informations de l\'article.' : 'Remplissez les informations du nouvel article.'}
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label className="text-zinc-400 text-sm">Titre</Label>
                <Input value={blogForm.title} onChange={e => setBlogForm({ ...blogForm, title: e.target.value })} className="bg-[#1a1a1a] border-zinc-700 text-white" placeholder="Titre de l'article" />
              </div>
              <div className="space-y-2">
                <Label className="text-zinc-400 text-sm">Slug</Label>
                <Input value={blogForm.slug} onChange={e => setBlogForm({ ...blogForm, slug: e.target.value })} className="bg-[#1a1a1a] border-zinc-700 text-white" placeholder="mon-article" />
              </div>
            </div>
            <div className="space-y-2">
              <Label className="text-zinc-400 text-sm">Extrait</Label>
              <Textarea value={blogForm.excerpt} onChange={e => setBlogForm({ ...blogForm, excerpt: e.target.value })} className="bg-[#1a1a1a] border-zinc-700 text-white min-h-[80px]" placeholder="Résumé de l'article" />
            </div>
            <div className="space-y-2">
              <Label className="text-zinc-400 text-sm">Contenu</Label>
              <Textarea value={blogForm.content} onChange={e => setBlogForm({ ...blogForm, content: e.target.value })} className="bg-[#1a1a1a] border-zinc-700 text-white min-h-[320px] font-mono text-sm" placeholder="Contenu complet (Markdown supporté)" />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label className="text-zinc-400 text-sm">Catégorie</Label>
                <Select value={blogForm.category} onValueChange={v => setBlogForm({ ...blogForm, category: v })}>
                  <SelectTrigger className="bg-[#1a1a1a] border-zinc-700 text-white">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-[#2a2a2a] border-zinc-700">
                    {BLOG_CATEGORIES.map(c => (
                      <SelectItem key={c} value={c}>{c}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="flex items-center gap-3 pt-6">
                <Switch checked={blogForm.published} onCheckedChange={v => setBlogForm({ ...blogForm, published: v })} />
                <Label className="text-zinc-400 text-sm">Publié</Label>
              </div>
            </div>
          </div>

          <DialogFooter className="gap-2">
            <Button variant="outline" className="border-zinc-700 text-zinc-300" onClick={() => setBlogDialogOpen(false)}>
              Annuler
            </Button>
            <Button className="bg-[#C9A96E] hover:bg-[#B8964D] text-[#1a1a1a]" onClick={saveBlogPost}>
              <Save className="w-4 h-4 mr-1" />
              {editingBlog ? 'Mettre à jour' : 'Créer'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Case Study Form Dialog */}
      <Dialog open={csDialogOpen} onOpenChange={setCsDialogOpen}>
        <DialogContent className="bg-[#222222] border-zinc-800 max-w-2xl max-h-[90vh] overflow-y-auto sm:max-w-2xl">
          <DialogHeader>
            <DialogTitle className="text-white">
              {editingCs ? 'Modifier l\'étude de cas' : 'Nouvelle étude de cas'}
            </DialogTitle>
            <DialogDescription className="text-zinc-500">
              {editingCs ? 'Modifiez les informations de l\'étude de cas.' : 'Remplissez les informations de la nouvelle étude.'}
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label className="text-zinc-400 text-sm">Titre</Label>
                <Input value={csForm.title} onChange={e => setCsForm({ ...csForm, title: e.target.value })} className="bg-[#1a1a1a] border-zinc-700 text-white" placeholder="Titre" />
              </div>
              <div className="space-y-2">
                <Label className="text-zinc-400 text-sm">Slug</Label>
                <Input value={csForm.slug} onChange={e => setCsForm({ ...csForm, slug: e.target.value })} className="bg-[#1a1a1a] border-zinc-700 text-white" placeholder="mon-etude" />
              </div>
            </div>
            <div className="space-y-2">
              <Label className="text-zinc-400 text-sm">Résumé</Label>
              <Textarea value={csForm.summary} onChange={e => setCsForm({ ...csForm, summary: e.target.value })} className="bg-[#1a1a1a] border-zinc-700 text-white min-h-[60px]" placeholder="Résumé" />
            </div>
            <div className="space-y-2">
              <Label className="text-zinc-400 text-sm">Situation initiale</Label>
              <Textarea value={csForm.initialSituation} onChange={e => setCsForm({ ...csForm, initialSituation: e.target.value })} className="bg-[#1a1a1a] border-zinc-700 text-white min-h-[80px]" placeholder="Situation de départ du client" />
            </div>
            <div className="space-y-2">
              <Label className="text-zinc-400 text-sm">Objectif</Label>
              <Textarea value={csForm.objective} onChange={e => setCsForm({ ...csForm, objective: e.target.value })} className="bg-[#1a1a1a] border-zinc-700 text-white min-h-[60px]" placeholder="Objectif visé" />
            </div>
            <div className="space-y-2">
              <Label className="text-zinc-400 text-sm">Stratégie</Label>
              <Textarea value={csForm.strategy} onChange={e => setCsForm({ ...csForm, strategy: e.target.value })} className="bg-[#1a1a1a] border-zinc-700 text-white min-h-[80px]" placeholder="Stratégie mise en place" />
            </div>
            <div className="space-y-2">
              <Label className="text-zinc-400 text-sm">Structure mise en place</Label>
              <Textarea value={csForm.structureImplemented} onChange={e => setCsForm({ ...csForm, structureImplemented: e.target.value })} className="bg-[#1a1a1a] border-zinc-700 text-white min-h-[60px]" placeholder="Structure mise en œuvre" />
            </div>
            <div className="space-y-2">
              <Label className="text-zinc-400 text-sm">Résultat</Label>
              <Textarea value={csForm.result} onChange={e => setCsForm({ ...csForm, result: e.target.value })} className="bg-[#1a1a1a] border-zinc-700 text-white min-h-[60px]" placeholder="Résultats obtenus" />
            </div>
            <div className="space-y-2">
              <Label className="text-zinc-400 text-sm">Note de conformité</Label>
              <Textarea value={csForm.complianceNote} onChange={e => setCsForm({ ...csForm, complianceNote: e.target.value })} className="bg-[#1a1a1a] border-zinc-700 text-white min-h-[60px]" placeholder="Note de conformité" />
            </div>
            <div className="flex items-center gap-3">
              <Switch checked={csForm.published} onCheckedChange={v => setCsForm({ ...csForm, published: v })} />
              <Label className="text-zinc-400 text-sm">Publié</Label>
            </div>
          </div>

          <DialogFooter className="gap-2">
            <Button variant="outline" className="border-zinc-700 text-zinc-300" onClick={() => setCsDialogOpen(false)}>
              Annuler
            </Button>
            <Button className="bg-[#C9A96E] hover:bg-[#B8964D] text-[#1a1a1a]" onClick={saveCaseStudy}>
              <Save className="w-4 h-4 mr-1" />
              {editingCs ? 'Mettre à jour' : 'Créer'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

// ============ SUB COMPONENTS ============

function StatCard({ title, value, icon, color, subtitle }: {
  title: string; value: string | number; icon: React.ReactNode; color: string; subtitle?: string;
}) {
  return (
    <Card className="bg-[#222222] border border-zinc-800 hover:border-[#C9A96E]/20 transition-colors duration-300">
      <CardContent className="p-5">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-xs text-zinc-500 uppercase tracking-wider">{title}</p>
            <p className="text-2xl font-bold text-white mt-1">{value}</p>
            {subtitle && <p className="text-xs text-zinc-500 mt-1">{subtitle}</p>}
          </div>
          <div className="w-10 h-10 rounded-lg flex items-center justify-center border" style={{ backgroundColor: `${color}15`, color, borderColor: `${color}30` }}>
            {icon}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

function InfoField({ label, value }: { label: string; value: string | null | undefined }) {
  return (
    <div>
      <p className="text-xs text-zinc-500 uppercase tracking-wider">{label}</p>
      <p className="text-sm text-zinc-300 mt-0.5">{value || '—'}</p>
    </div>
  );
}
