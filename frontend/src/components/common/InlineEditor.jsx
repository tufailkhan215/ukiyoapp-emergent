// Inline Visual Editor - Click-to-edit functionality for CMS preview
import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Check, Type, Image, Link as LinkIcon, Hash, Pencil } from 'lucide-react';

// ================== INLINE EDIT TOOLTIP ==================
const InlineEditTooltip = ({ position, fieldType, value, onSave, onCancel }) => {
  const [editValue, setEditValue] = useState(value || '');
  const inputRef = useRef(null);
  
  useEffect(() => {
    setEditValue(value || '');
    inputRef.current?.focus();
  }, [value]);
  
  const handleSave = () => {
    onSave(editValue);
  };
  
  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSave();
    } else if (e.key === 'Escape') {
      onCancel();
    }
  };
  
  const iconMap = {
    text: Type,
    textarea: Type,
    image: Image,
    link: LinkIcon,
    number: Hash,
  };
  
  const Icon = iconMap[fieldType] || Type;
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 10, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 10, scale: 0.95 }}
      className="fixed z-[9999] bg-[#1a1a1a] border border-white/20 rounded-xl shadow-2xl overflow-hidden"
      style={{
        left: Math.min(position.x, window.innerWidth - 360),
        top: Math.min(position.y + 10, window.innerHeight - 200),
        width: '340px',
      }}
    >
      <div className="flex items-center gap-2 px-3 py-2 bg-white/5 border-b border-white/10">
        <Icon className="w-4 h-4 text-white/50" />
        <span className="text-xs font-medium text-white/70">Edit {fieldType}</span>
        <div className="flex-1" />
        <button 
          onClick={onCancel}
          className="p-1 hover:bg-white/10 rounded transition-colors"
        >
          <X className="w-4 h-4 text-white/50" />
        </button>
      </div>
      
      <div className="p-3">
        {fieldType === 'textarea' ? (
          <textarea
            ref={inputRef}
            value={editValue}
            onChange={(e) => setEditValue(e.target.value)}
            onKeyDown={handleKeyDown}
            className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-white text-sm focus:border-white/30 focus:outline-none resize-none"
            rows={4}
            placeholder="Enter text..."
          />
        ) : (
          <input
            ref={inputRef}
            type={fieldType === 'number' ? 'text' : 'text'}
            value={editValue}
            onChange={(e) => setEditValue(e.target.value)}
            onKeyDown={handleKeyDown}
            className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-white text-sm focus:border-white/30 focus:outline-none"
            placeholder={`Enter ${fieldType}...`}
          />
        )}
        
        <div className="flex items-center justify-end gap-2 mt-3">
          <button
            onClick={onCancel}
            className="px-3 py-1.5 text-sm text-white/60 hover:text-white hover:bg-white/10 rounded-lg transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            className="px-3 py-1.5 text-sm bg-white text-black rounded-lg font-medium hover:bg-gray-200 transition-colors flex items-center gap-1"
          >
            <Check className="w-4 h-4" />
            Save
          </button>
        </div>
      </div>
    </motion.div>
  );
};

// ================== EDITABLE HIGHLIGHT ==================
const EditableHighlight = ({ element, onClick }) => {
  const [bounds, setBounds] = useState(null);
  
  useEffect(() => {
    if (element) {
      const rect = element.getBoundingClientRect();
      setBounds({
        top: rect.top,
        left: rect.left,
        width: rect.width,
        height: rect.height,
      });
    }
  }, [element]);
  
  if (!bounds) return null;
  
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="fixed pointer-events-none z-[9998]"
      style={{
        top: bounds.top - 2,
        left: bounds.left - 2,
        width: bounds.width + 4,
        height: bounds.height + 4,
      }}
    >
      <div className="absolute inset-0 border-2 border-blue-500 rounded-lg" />
      <motion.button
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        className="absolute -top-3 -right-3 w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center pointer-events-auto cursor-pointer hover:bg-blue-600 transition-colors"
        onClick={onClick}
      >
        <Pencil className="w-3 h-3 text-white" />
      </motion.button>
    </motion.div>
  );
};

// ================== INLINE EDITOR CONTEXT ==================
export const InlineEditorContext = React.createContext(null);

export const useInlineEditor = () => React.useContext(InlineEditorContext);

// ================== INLINE EDITOR PROVIDER ==================
export const InlineEditorProvider = ({ 
  children, 
  enabled = false, 
  onFieldUpdate,
  pageId = 'home'
}) => {
  const [editingField, setEditingField] = useState(null);
  const [hoveredElement, setHoveredElement] = useState(null);
  const [editPosition, setEditPosition] = useState({ x: 0, y: 0 });
  
  // Handle mouse over CMS fields
  const handleMouseMove = useCallback((e) => {
    if (!enabled) return;
    
    const target = e.target.closest('[data-cms-field]');
    if (target && target !== hoveredElement) {
      setHoveredElement(target);
    } else if (!target && hoveredElement) {
      setHoveredElement(null);
    }
  }, [enabled, hoveredElement]);
  
  // Handle click on CMS field
  const handleClick = useCallback((e) => {
    if (!enabled) return;
    
    const target = e.target.closest('[data-cms-field]');
    if (target) {
      e.preventDefault();
      e.stopPropagation();
      
      const fieldId = target.getAttribute('data-cms-field');
      const fieldType = target.getAttribute('data-cms-type') || 'text';
      const currentValue = target.innerText || target.getAttribute('data-cms-value') || '';
      const sectionId = target.closest('[data-cms-section]')?.getAttribute('data-cms-section') || 'hero';
      
      setEditingField({
        fieldId,
        fieldType,
        currentValue,
        sectionId,
        element: target,
      });
      
      const rect = target.getBoundingClientRect();
      setEditPosition({
        x: rect.left,
        y: rect.bottom,
      });
    }
  }, [enabled]);
  
  // Set up event listeners
  useEffect(() => {
    if (enabled) {
      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('click', handleClick, true);
      
      // Add edit mode class to body
      document.body.classList.add('cms-edit-mode');
      
      return () => {
        document.removeEventListener('mousemove', handleMouseMove);
        document.removeEventListener('click', handleClick, true);
        document.body.classList.remove('cms-edit-mode');
      };
    }
  }, [enabled, handleMouseMove, handleClick]);
  
  const handleSave = (newValue) => {
    if (editingField && onFieldUpdate) {
      onFieldUpdate(
        pageId,
        editingField.sectionId,
        editingField.fieldId,
        newValue
      );
      
      // Update the DOM element directly for instant feedback
      if (editingField.element) {
        editingField.element.innerText = newValue;
      }
    }
    setEditingField(null);
    setHoveredElement(null);
  };
  
  const handleCancel = () => {
    setEditingField(null);
  };
  
  const value = {
    enabled,
    editingField,
    setEditingField,
  };
  
  return (
    <InlineEditorContext.Provider value={value}>
      {children}
      
      {/* Hover highlight */}
      {enabled && hoveredElement && !editingField && (
        <EditableHighlight 
          element={hoveredElement}
          onClick={() => {
            const fieldId = hoveredElement.getAttribute('data-cms-field');
            const fieldType = hoveredElement.getAttribute('data-cms-type') || 'text';
            const currentValue = hoveredElement.innerText || '';
            const sectionId = hoveredElement.closest('[data-cms-section]')?.getAttribute('data-cms-section') || 'hero';
            
            setEditingField({
              fieldId,
              fieldType,
              currentValue,
              sectionId,
              element: hoveredElement,
            });
            
            const rect = hoveredElement.getBoundingClientRect();
            setEditPosition({ x: rect.left, y: rect.bottom });
          }}
        />
      )}
      
      {/* Edit tooltip */}
      <AnimatePresence>
        {editingField && (
          <InlineEditTooltip
            position={editPosition}
            fieldType={editingField.fieldType}
            value={editingField.currentValue}
            onSave={handleSave}
            onCancel={handleCancel}
          />
        )}
      </AnimatePresence>
      
      {/* Edit mode indicator */}
      {enabled && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="fixed bottom-4 left-1/2 -translate-x-1/2 z-[9997] px-4 py-2 bg-blue-500 text-white rounded-full text-sm font-medium shadow-lg flex items-center gap-2"
        >
          <Pencil className="w-4 h-4" />
          Edit Mode Active - Click any highlighted element to edit
        </motion.div>
      )}
      
      {/* Global styles for edit mode */}
      {enabled && (
        <style>{`
          .cms-edit-mode [data-cms-field] {
            cursor: pointer !important;
            transition: outline 0.2s ease;
          }
          .cms-edit-mode [data-cms-field]:hover {
            outline: 2px dashed rgba(59, 130, 246, 0.5);
            outline-offset: 4px;
          }
        `}</style>
      )}
    </InlineEditorContext.Provider>
  );
};

export default InlineEditorProvider;
