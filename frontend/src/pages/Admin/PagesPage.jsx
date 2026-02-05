// Page Editor - Visual CMS for editing website pages
import React, { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence, Reorder } from 'framer-motion';
import { 
  Layout, Save, Eye, EyeOff, Plus, Trash2, GripVertical, ChevronDown, ChevronUp,
  Type, Image, Link, Hash, Palette, List, FileText, BarChart3, MessageSquare,
  MousePointer, Grid, Video, Settings, Undo, Redo, Check, X, ExternalLink,
  Monitor, Smartphone, Tablet, RefreshCw, History, Upload, Sparkles, Pencil
} from 'lucide-react';
import { api } from './AdminDashboard';

// ================== FIELD EDITOR COMPONENTS ==================
const TextField = ({ field, value, onChange }) => (
  <div className="space-y-1">
    <label className="text-xs font-medium text-white/60">{field.label}</label>
    <input
      type="text"
      value={value || ''}
      onChange={(e) => onChange(field.id, e.target.value)}
      placeholder={field.placeholder}
      className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-white text-sm focus:border-white/30 focus:outline-none transition-colors"
    />
  </div>
);

const TextareaField = ({ field, value, onChange }) => (
  <div className="space-y-1">
    <label className="text-xs font-medium text-white/60">{field.label}</label>
    <textarea
      value={value || ''}
      onChange={(e) => onChange(field.id, e.target.value)}
      placeholder={field.placeholder}
      rows={3}
      className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-white text-sm focus:border-white/30 focus:outline-none transition-colors resize-none"
    />
  </div>
);

const ImageField = ({ field, value, onChange }) => {
  const [uploading, setUploading] = useState(false);
  
  const handleUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    
    setUploading(true);
    try {
      const formData = new FormData();
      formData.append('file', file);
      
      const token = localStorage.getItem('admin_token');
      const response = await fetch(`${process.env.REACT_APP_BACKEND_URL}/api/media/upload`, {
        method: 'POST',
        headers: { 'Authorization': `Bearer ${token}` },
        body: formData,
      });
      
      if (response.ok) {
        const data = await response.json();
        onChange(field.id, data.url);
      }
    } catch (err) {
      console.error('Upload failed:', err);
    }
    setUploading(false);
  };
  
  return (
    <div className="space-y-1">
      <label className="text-xs font-medium text-white/60">{field.label}</label>
      <div className="flex gap-2">
        <input
          type="text"
          value={value || ''}
          onChange={(e) => onChange(field.id, e.target.value)}
          placeholder={field.placeholder || "Image URL"}
          className="flex-1 px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-white text-sm focus:border-white/30 focus:outline-none transition-colors"
        />
        <label className="px-3 py-2 bg-white/10 hover:bg-white/20 rounded-lg cursor-pointer transition-colors flex items-center gap-2">
          <Upload className="w-4 h-4 text-white/60" />
          <input type="file" accept="image/*" onChange={handleUpload} className="hidden" />
          {uploading && <RefreshCw className="w-4 h-4 text-white/60 animate-spin" />}
        </label>
      </div>
      {value && (
        <div className="mt-2 relative rounded-lg overflow-hidden bg-white/5 aspect-video">
          <img src={value} alt="Preview" className="w-full h-full object-cover" />
        </div>
      )}
    </div>
  );
};

const LinkField = ({ field, value, onChange }) => (
  <div className="space-y-1">
    <label className="text-xs font-medium text-white/60">{field.label}</label>
    <div className="flex gap-2">
      <input
        type="text"
        value={value || ''}
        onChange={(e) => onChange(field.id, e.target.value)}
        placeholder={field.placeholder || "/page-link"}
        className="flex-1 px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-white text-sm focus:border-white/30 focus:outline-none transition-colors"
      />
      <a
        href={value || '#'}
        target="_blank"
        rel="noopener noreferrer"
        className="px-3 py-2 bg-white/10 hover:bg-white/20 rounded-lg transition-colors"
      >
        <ExternalLink className="w-4 h-4 text-white/60" />
      </a>
    </div>
  </div>
);

const NumberField = ({ field, value, onChange }) => (
  <div className="space-y-1">
    <label className="text-xs font-medium text-white/60">{field.label}</label>
    <input
      type="text"
      value={value || ''}
      onChange={(e) => onChange(field.id, e.target.value)}
      placeholder={field.placeholder}
      className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-white text-sm focus:border-white/30 focus:outline-none transition-colors"
    />
  </div>
);

const ColorField = ({ field, value, onChange }) => (
  <div className="space-y-1">
    <label className="text-xs font-medium text-white/60">{field.label}</label>
    <div className="flex gap-2">
      <input
        type="color"
        value={value || '#ffffff'}
        onChange={(e) => onChange(field.id, e.target.value)}
        className="w-10 h-10 rounded-lg cursor-pointer bg-transparent"
      />
      <input
        type="text"
        value={value || ''}
        onChange={(e) => onChange(field.id, e.target.value)}
        placeholder="#ffffff"
        className="flex-1 px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-white text-sm focus:border-white/30 focus:outline-none transition-colors"
      />
    </div>
  </div>
);

const ListField = ({ field, value, onChange }) => (
  <div className="space-y-1">
    <label className="text-xs font-medium text-white/60">{field.label}</label>
    <textarea
      value={value || ''}
      onChange={(e) => onChange(field.id, e.target.value)}
      placeholder="Item 1, Item 2, Item 3 (comma separated)"
      rows={2}
      className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-white text-sm focus:border-white/30 focus:outline-none transition-colors resize-none"
    />
    <p className="text-[10px] text-white/40">Separate items with commas</p>
  </div>
);

// Field renderer
const FieldEditor = ({ field, value, onChange }) => {
  const fieldComponents = {
    text: TextField,
    textarea: TextareaField,
    image: ImageField,
    link: LinkField,
    number: NumberField,
    color: ColorField,
    list: ListField,
  };
  
  const Component = fieldComponents[field.type] || TextField;
  return <Component field={field} value={value} onChange={onChange} />;
};

// ================== SECTION CARD ==================
const SectionCard = ({ section, isExpanded, onToggle, onUpdate, onDelete, onToggleEnabled }) => {
  const iconMap = {
    hero: Layout,
    stats: BarChart3,
    testimonials: MessageSquare,
    cta: MousePointer,
    content: FileText,
    features: Grid,
    gallery: Image,
    video: Video,
    trusted_by: Sparkles,
    statement: Type,
    transformation: RefreshCw,
    services: Grid,
    contact_info: FileText,
    booking: MousePointer,
    mission: FileText,
    values: List,
  };
  
  const Icon = iconMap[section.type] || Layout;
  
  const handleFieldChange = (fieldId, value) => {
    const updatedFields = section.fields.map(f => 
      f.id === fieldId ? { ...f, value } : f
    );
    onUpdate({ ...section, fields: updatedFields });
  };
  
  return (
    <motion.div
      layout
      className={`bg-white/[0.02] border rounded-xl overflow-hidden transition-colors ${
        section.enabled ? 'border-white/10' : 'border-white/5 opacity-60'
      }`}
    >
      {/* Section Header */}
      <div 
        className="flex items-center gap-3 p-4 cursor-pointer hover:bg-white/5 transition-colors"
        onClick={onToggle}
      >
        <div className="cursor-grab" onClick={(e) => e.stopPropagation()}>
          <GripVertical className="w-4 h-4 text-white/30" />
        </div>
        
        <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${
          section.enabled ? 'bg-white/10' : 'bg-white/5'
        }`}>
          <Icon className="w-4 h-4 text-white/60" />
        </div>
        
        <div className="flex-1">
          <h4 className="text-sm font-medium text-white">{section.name}</h4>
          <p className="text-xs text-white/40">{section.type}</p>
        </div>
        
        <button
          onClick={(e) => { e.stopPropagation(); onToggleEnabled(); }}
          className={`p-2 rounded-lg transition-colors ${
            section.enabled ? 'bg-emerald-500/20 text-emerald-400' : 'bg-white/5 text-white/30'
          }`}
          title={section.enabled ? 'Disable section' : 'Enable section'}
        >
          {section.enabled ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
        </button>
        
        <button
          onClick={(e) => { e.stopPropagation(); onDelete(); }}
          className="p-2 rounded-lg bg-white/5 hover:bg-red-500/20 text-white/30 hover:text-red-400 transition-colors"
        >
          <Trash2 className="w-4 h-4" />
        </button>
        
        {isExpanded ? (
          <ChevronUp className="w-4 h-4 text-white/40" />
        ) : (
          <ChevronDown className="w-4 h-4 text-white/40" />
        )}
      </div>
      
      {/* Section Fields */}
      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="border-t border-white/5"
          >
            <div className="p-4 space-y-4">
              {section.fields.map((field) => (
                <FieldEditor
                  key={field.id}
                  field={field}
                  value={field.value}
                  onChange={handleFieldChange}
                />
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

// ================== SECTION TEMPLATES MODAL ==================
const AddSectionModal = ({ isOpen, onClose, onAdd }) => {
  const [templates, setTemplates] = useState([]);
  const [loading, setLoading] = useState(false);
  
  useEffect(() => {
    if (isOpen) {
      setLoading(true);
      api.get('/api/pages/templates/sections')
        .then(data => setTemplates(data))
        .catch(console.error)
        .finally(() => setLoading(false));
    }
  }, [isOpen]);
  
  const iconMap = {
    layout: Layout,
    'bar-chart': BarChart3,
    'message-square': MessageSquare,
    'mouse-pointer': MousePointer,
    'file-text': FileText,
    grid: Grid,
    image: Image,
    video: Video,
  };
  
  if (!isOpen) return null;
  
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.95, opacity: 0 }}
        className="bg-[#111] border border-white/10 rounded-2xl w-full max-w-2xl max-h-[80vh] overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-4 border-b border-white/10 flex items-center justify-between">
          <h3 className="text-lg font-semibold text-white">Add Section</h3>
          <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-lg transition-colors">
            <X className="w-5 h-5 text-white/60" />
          </button>
        </div>
        
        <div className="p-4 overflow-y-auto max-h-[60vh]">
          {loading ? (
            <div className="flex items-center justify-center py-12">
              <RefreshCw className="w-6 h-6 text-white/40 animate-spin" />
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-3">
              {templates.map((template) => {
                const Icon = iconMap[template.icon] || Layout;
                return (
                  <button
                    key={template.id}
                    onClick={() => {
                      const newSection = {
                        id: `${template.id}_${Date.now()}`,
                        type: template.id,
                        name: template.name,
                        enabled: true,
                        order: 999,
                        fields: template.fields,
                      };
                      onAdd(newSection);
                      onClose();
                    }}
                    className="p-4 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 rounded-xl text-left transition-colors group"
                  >
                    <div className="flex items-center gap-3 mb-2">
                      <div className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center group-hover:bg-white/20 transition-colors">
                        <Icon className="w-5 h-5 text-white/60" />
                      </div>
                      <h4 className="text-sm font-medium text-white">{template.name}</h4>
                    </div>
                    <p className="text-xs text-white/40">{template.description}</p>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
};

// ================== LIVE PREVIEW ==================
const LivePreview = ({ pageId, sections, viewMode, editMode, onFieldUpdate }) => {
  const iframeRef = useRef(null);
  const previewUrl = `${window.location.origin}${pageId === 'home' ? '/' : `/${pageId}`}${editMode ? '?editMode=true' : ''}`;
  
  const viewportStyles = {
    desktop: 'w-full',
    tablet: 'w-[768px] mx-auto',
    mobile: 'w-[375px] mx-auto',
  };
  
  // Listen for messages from iframe for inline editing
  useEffect(() => {
    const handleMessage = (event) => {
      if (event.data?.type === 'CMS_FIELD_UPDATE') {
        const { sectionId, fieldId, value } = event.data;
        onFieldUpdate?.(sectionId, fieldId, value);
      }
    };
    
    window.addEventListener('message', handleMessage);
    return () => window.removeEventListener('message', handleMessage);
  }, [onFieldUpdate]);
  
  // Refresh iframe when sections change
  const refreshPreview = () => {
    if (iframeRef.current) {
      iframeRef.current.src = iframeRef.current.src;
    }
  };
  
  return (
    <div className={`h-full bg-white/5 rounded-xl overflow-hidden relative ${viewportStyles[viewMode]}`}>
      {editMode && (
        <div className="absolute top-2 left-2 z-10 px-2 py-1 bg-blue-500 text-white text-xs rounded-full font-medium">
          Edit Mode
        </div>
      )}
      <iframe
        ref={iframeRef}
        src={previewUrl}
        className="w-full h-full border-0"
        title="Page Preview"
      />
    </div>
  );
};

// ================== MAIN PAGE EDITOR ==================
export const PageEditor = ({ pageId, onBack }) => {
  const [page, setPage] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [expandedSection, setExpandedSection] = useState(null);
  const [showAddModal, setShowAddModal] = useState(false);
  const [viewMode, setViewMode] = useState('desktop');
  const [showPreview, setShowPreview] = useState(true);
  const [hasChanges, setHasChanges] = useState(false);
  const [editMode, setEditMode] = useState(false);
  
  // Load page data
  useEffect(() => {
    loadPage();
  }, [pageId]);
  
  const loadPage = async () => {
    setLoading(true);
    try {
      const data = await api.get(`/api/pages/${pageId}`);
      setPage(data);
    } catch (err) {
      console.error('Failed to load page:', err);
    }
    setLoading(false);
  };
  
  const handleSave = async () => {
    if (!page) return;
    
    setSaving(true);
    try {
      await api.put(`/api/pages/${pageId}`, {
        sections: page.sections,
        seo: page.seo,
      });
      setHasChanges(false);
    } catch (err) {
      console.error('Failed to save:', err);
    }
    setSaving(false);
  };
  
  const handleSectionUpdate = (updatedSection) => {
    setPage(prev => ({
      ...prev,
      sections: prev.sections.map(s => 
        s.id === updatedSection.id ? updatedSection : s
      ),
    }));
    setHasChanges(true);
  };
  
  const handleSectionDelete = (sectionId) => {
    if (!window.confirm('Delete this section?')) return;
    
    setPage(prev => ({
      ...prev,
      sections: prev.sections.filter(s => s.id !== sectionId),
    }));
    setHasChanges(true);
  };
  
  const handleToggleEnabled = (sectionId) => {
    setPage(prev => ({
      ...prev,
      sections: prev.sections.map(s => 
        s.id === sectionId ? { ...s, enabled: !s.enabled } : s
      ),
    }));
    setHasChanges(true);
  };
  
  const handleAddSection = (newSection) => {
    setPage(prev => ({
      ...prev,
      sections: [...prev.sections, newSection],
    }));
    setHasChanges(true);
  };
  
  const handleReorder = (newOrder) => {
    setPage(prev => ({
      ...prev,
      sections: newOrder.map((s, i) => ({ ...s, order: i })),
    }));
    setHasChanges(true);
  };
  
  const handlePublish = async () => {
    try {
      await api.post(`/api/pages/${pageId}/publish`);
      loadPage();
    } catch (err) {
      console.error('Failed to publish:', err);
    }
  };
  
  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <RefreshCw className="w-6 h-6 text-white/40 animate-spin" />
      </div>
    );
  }
  
  if (!page) {
    return (
      <div className="text-center py-12">
        <p className="text-white/60">Page not found</p>
      </div>
    );
  }
  
  return (
    <div className="h-full flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-white/10">
        <div className="flex items-center gap-4">
          <button
            onClick={onBack}
            className="px-3 py-1.5 bg-white/5 hover:bg-white/10 rounded-lg text-sm text-white/60 transition-colors"
          >
            ← Back
          </button>
          <div>
            <h2 className="text-lg font-semibold text-white">{page.page_name}</h2>
            <p className="text-xs text-white/40">{page.slug}</p>
          </div>
          {hasChanges && (
            <span className="px-2 py-0.5 bg-yellow-500/20 text-yellow-400 text-xs rounded-full">
              Unsaved changes
            </span>
          )}
        </div>
        
        <div className="flex items-center gap-2">
          {/* View Mode Toggle */}
          <div className="flex items-center bg-white/5 rounded-lg p-1">
            <button
              onClick={() => setViewMode('desktop')}
              className={`p-2 rounded-md transition-colors ${viewMode === 'desktop' ? 'bg-white/10 text-white' : 'text-white/40 hover:text-white/60'}`}
            >
              <Monitor className="w-4 h-4" />
            </button>
            <button
              onClick={() => setViewMode('tablet')}
              className={`p-2 rounded-md transition-colors ${viewMode === 'tablet' ? 'bg-white/10 text-white' : 'text-white/40 hover:text-white/60'}`}
            >
              <Tablet className="w-4 h-4" />
            </button>
            <button
              onClick={() => setViewMode('mobile')}
              className={`p-2 rounded-md transition-colors ${viewMode === 'mobile' ? 'bg-white/10 text-white' : 'text-white/40 hover:text-white/60'}`}
            >
              <Smartphone className="w-4 h-4" />
            </button>
          </div>
          
          {/* Edit Mode Toggle */}
          <button
            onClick={() => setEditMode(!editMode)}
            className={`flex items-center gap-1.5 px-3 py-2 rounded-lg transition-colors ${
              editMode 
                ? 'bg-blue-500 text-white' 
                : 'bg-white/5 text-white/40 hover:text-white/60'
            }`}
            title="Toggle inline editing"
          >
            <Pencil className="w-4 h-4" />
            <span className="text-sm font-medium">Edit</span>
          </button>
          
          {/* Preview Toggle */}
          <button
            onClick={() => setShowPreview(!showPreview)}
            className={`p-2 rounded-lg transition-colors ${showPreview ? 'bg-white/10 text-white' : 'bg-white/5 text-white/40'}`}
          >
            <Eye className="w-4 h-4" />
          </button>
          
          {/* Save Button */}
          <button
            onClick={handleSave}
            disabled={saving || !hasChanges}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-colors ${
              hasChanges 
                ? 'bg-white text-black hover:bg-gray-200' 
                : 'bg-white/10 text-white/40 cursor-not-allowed'
            }`}
          >
            {saving ? (
              <RefreshCw className="w-4 h-4 animate-spin" />
            ) : (
              <Save className="w-4 h-4" />
            )}
            Save
          </button>
          
          {/* Publish Button */}
          <button
            onClick={handlePublish}
            className="flex items-center gap-2 px-4 py-2 bg-emerald-500 hover:bg-emerald-600 text-white rounded-lg font-medium transition-colors"
          >
            <Check className="w-4 h-4" />
            Publish
          </button>
        </div>
      </div>
      
      {/* Main Content */}
      <div className="flex-1 flex overflow-hidden">
        {/* Sections Panel */}
        <div className={`${showPreview ? 'w-1/2 xl:w-2/5' : 'w-full'} border-r border-white/10 overflow-y-auto`}>
          <div className="p-4">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-medium text-white/60">Sections</h3>
              <button
                onClick={() => setShowAddModal(true)}
                className="flex items-center gap-1 px-3 py-1.5 bg-white/10 hover:bg-white/20 rounded-lg text-xs text-white transition-colors"
              >
                <Plus className="w-3 h-3" />
                Add Section
              </button>
            </div>
            
            {/* Draggable Sections List */}
            <Reorder.Group 
              axis="y" 
              values={page.sections} 
              onReorder={handleReorder}
              className="space-y-2"
            >
              {page.sections.map((section) => (
                <Reorder.Item key={section.id} value={section}>
                  <SectionCard
                    section={section}
                    isExpanded={expandedSection === section.id}
                    onToggle={() => setExpandedSection(
                      expandedSection === section.id ? null : section.id
                    )}
                    onUpdate={handleSectionUpdate}
                    onDelete={() => handleSectionDelete(section.id)}
                    onToggleEnabled={() => handleToggleEnabled(section.id)}
                  />
                </Reorder.Item>
              ))}
            </Reorder.Group>
            
            {page.sections.length === 0 && (
              <div className="text-center py-12 bg-white/5 rounded-xl border border-dashed border-white/10">
                <Layout className="w-8 h-8 text-white/20 mx-auto mb-3" />
                <p className="text-white/40 text-sm">No sections yet</p>
                <button
                  onClick={() => setShowAddModal(true)}
                  className="mt-3 px-4 py-2 bg-white/10 hover:bg-white/20 rounded-lg text-sm text-white transition-colors"
                >
                  Add your first section
                </button>
              </div>
            )}
          </div>
        </div>
        
        {/* Preview Panel */}
        {showPreview && (
          <div className="flex-1 p-4 bg-black/50 overflow-hidden">
            <LivePreview 
              pageId={pageId} 
              sections={page.sections} 
              viewMode={viewMode}
              editMode={editMode}
              onFieldUpdate={(sectionId, fieldId, value) => {
                // Update the section field when inline edit happens
                setPage(prev => ({
                  ...prev,
                  sections: prev.sections.map(s => 
                    s.id === sectionId 
                      ? {
                          ...s,
                          fields: s.fields.map(f => 
                            f.id === fieldId ? { ...f, value } : f
                          )
                        }
                      : s
                  ),
                }));
                setHasChanges(true);
              }}
            />
          </div>
        )}
      </div>
      
      {/* Add Section Modal */}
      <AnimatePresence>
        {showAddModal && (
          <AddSectionModal
            isOpen={showAddModal}
            onClose={() => setShowAddModal(false)}
            onAdd={handleAddSection}
          />
        )}
      </AnimatePresence>
    </div>
  );
};

// ================== PAGE LIST ==================
export const PagesList = ({ onEditPage }) => {
  const [pages, setPages] = useState([]);
  const [loading, setLoading] = useState(true);
  
  useEffect(() => {
    loadPages();
  }, []);
  
  const loadPages = async () => {
    setLoading(true);
    try {
      const data = await api.get('/api/pages/');
      setPages(data);
    } catch (err) {
      console.error('Failed to load pages:', err);
    }
    setLoading(false);
  };
  
  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <RefreshCw className="w-6 h-6 text-white/40 animate-spin" />
      </div>
    );
  }
  
  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-white">Page Editor</h1>
          <p className="text-white/50 mt-1">Edit content on your website pages</p>
        </div>
      </div>
      
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {pages.map((page) => (
          <motion.button
            key={page.page_id}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => onEditPage(page.page_id)}
            className="p-6 bg-white/[0.02] hover:bg-white/[0.05] border border-white/10 hover:border-white/20 rounded-xl text-left transition-colors group"
          >
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center group-hover:bg-white/20 transition-colors">
                <Layout className="w-5 h-5 text-white/60" />
              </div>
              <div className="flex-1">
                <h3 className="text-white font-medium">{page.page_name}</h3>
                <p className="text-xs text-white/40">{page.slug}</p>
              </div>
            </div>
            
            <div className="flex items-center justify-between text-xs">
              <span className="text-white/40">
                {page.sections?.length || 0} sections
              </span>
              <span className={`px-2 py-0.5 rounded-full ${
                page.status === 'published' 
                  ? 'bg-emerald-500/20 text-emerald-400' 
                  : 'bg-yellow-500/20 text-yellow-400'
              }`}>
                {page.status}
              </span>
            </div>
          </motion.button>
        ))}
      </div>
    </div>
  );
};

// ================== MAIN COMPONENT ==================
const PagesPage = () => {
  const [editingPage, setEditingPage] = useState(null);
  
  if (editingPage) {
    return (
      <PageEditor 
        pageId={editingPage} 
        onBack={() => setEditingPage(null)} 
      />
    );
  }
  
  return <PagesList onEditPage={setEditingPage} />;
};

export default PagesPage;
