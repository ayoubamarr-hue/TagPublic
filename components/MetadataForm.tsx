import React, { useState, useEffect } from 'react';
import { Copy, Check } from 'lucide-react';
import { DesignMetadata } from '../types';

interface MetadataFormProps {
  metadata: DesignMetadata;
}

export const MetadataForm: React.FC<MetadataFormProps> = ({ metadata }) => {
  const [formData, setFormData] = useState<DesignMetadata>(metadata);
  const [copiedField, setCopiedField] = useState<string | null>(null);

  // Sync state if prop changes (e.g., new generation)
  useEffect(() => {
    setFormData(metadata);
  }, [metadata]);

  const handleChange = (field: keyof DesignMetadata, value: string | string[]) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleCopy = async (text: string, fieldName: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedField(fieldName);
      setTimeout(() => setCopiedField(null), 2000);
    } catch (err) {
      console.error('Failed to copy text: ', err);
    }
  };

  const copyTags = () => {
    const tagsString = [formData.mainTag, ...formData.supportingTags].join(', ');
    handleCopy(tagsString, 'allTags');
  };

  return (
    <div className="space-y-6">
      {/* Title Section */}
      <div className="space-y-1">
        <div className="flex justify-between items-center">
            <label className="block text-sm font-bold text-gray-800">Design Title</label>
             <button 
                onClick={() => handleCopy(formData.title, 'title')}
                className="text-xs text-blue-600 hover:text-blue-800 flex items-center gap-1"
            >
                {copiedField === 'title' ? <Check size={14} /> : <Copy size={14} />}
                {copiedField === 'title' ? 'Copied' : 'Copy'}
            </button>
        </div>
        <p className="text-xs text-gray-500 mb-1">Give your design a name!</p>
        <input
          type="text"
          value={formData.title}
          onChange={(e) => handleChange('title', e.target.value)}
          className="w-full px-4 py-2 bg-white border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-shadow text-gray-700"
          placeholder="Enter a catchy title"
        />
      </div>

      {/* Description Section */}
      <div className="space-y-1">
        <div className="flex justify-between items-center">
            <label className="block text-sm font-bold text-gray-800">Description</label>
            <button 
                onClick={() => handleCopy(formData.description, 'description')}
                className="text-xs text-blue-600 hover:text-blue-800 flex items-center gap-1"
            >
                {copiedField === 'description' ? <Check size={14} /> : <Copy size={14} />}
                {copiedField === 'description' ? 'Copied' : 'Copy'}
            </button>
        </div>
        <p className="text-xs text-gray-500 mb-1">Describe your design in a short sentence or two!</p>
        <textarea
          value={formData.description}
          onChange={(e) => handleChange('description', e.target.value)}
          rows={3}
          className="w-full px-4 py-2 bg-white border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-shadow text-gray-700 resize-none"
          placeholder="Enter a description"
        />
      </div>

      <div className="grid grid-cols-1 gap-6">
        {/* Main Tag */}
        <div className="space-y-1">
             <div className="flex justify-between items-center">
                <label className="block text-sm font-bold text-gray-800">Main Tag</label>
                <button 
                    onClick={() => handleCopy(formData.mainTag, 'mainTag')}
                    className="text-xs text-blue-600 hover:text-blue-800 flex items-center gap-1"
                >
                    {copiedField === 'mainTag' ? <Check size={14} /> : <Copy size={14} />}
                    {copiedField === 'mainTag' ? 'Copied' : 'Copy'}
                </button>
            </div>
          <p className="text-xs text-gray-500 mb-1">What (1) tag would I search to find your design?</p>
          <input
            type="text"
            value={formData.mainTag}
            onChange={(e) => handleChange('mainTag', e.target.value)}
            className="w-full px-4 py-2 bg-white border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-shadow text-gray-700"
            placeholder="Main tag"
          />
        </div>

        {/* Supporting Tags */}
        <div className="space-y-1">
             <div className="flex justify-between items-center">
                <label className="block text-sm font-bold text-gray-800">Supporting Tags</label>
                <button 
                    onClick={copyTags}
                    className="text-xs text-blue-600 hover:text-blue-800 flex items-center gap-1 font-semibold"
                >
                     {copiedField === 'allTags' ? <Check size={14} /> : <Copy size={14} />}
                     {copiedField === 'allTags' ? 'Copied All' : 'Copy All Tags'}
                </button>
            </div>
          <p className="text-xs text-gray-500 mb-1">What other relevant tags would customers use to find your design?</p>
          <div className="w-full p-2 bg-white border border-gray-300 rounded-md min-h-[120px] flex flex-wrap gap-2 content-start">
            {formData.supportingTags.map((tag, index) => (
              <span
                key={index}
                className="inline-flex items-center px-3 py-1 rounded bg-gray-200 text-gray-700 text-sm font-medium"
              >
                {tag}
              </span>
            ))}
            {formData.supportingTags.length === 0 && (
                <span className="text-gray-400 text-sm italic p-2">Tags will appear here...</span>
            )}
          </div>
           <p className="text-xs text-gray-400 text-right mt-1">{formData.supportingTags.length} tags</p>
        </div>
      </div>
      
       {/* Compliance/Fake UI for realism */}
       <div className="pt-4 border-t border-gray-200">
         <p className="text-sm font-bold text-gray-800 mb-2">Does this design contain Mature Content?</p>
         <div className="flex items-center gap-4">
             <label className="flex items-center gap-2 cursor-pointer">
                 <input type="radio" name="mature" className="w-4 h-4 text-blue-600" />
                 <span className="text-sm text-gray-700">Yes</span>
             </label>
             <label className="flex items-center gap-2 cursor-pointer">
                 <input type="radio" name="mature" defaultChecked className="w-4 h-4 text-blue-600" />
                 <span className="text-sm text-gray-700">No</span>
             </label>
         </div>
       </div>

    </div>
  );
};
