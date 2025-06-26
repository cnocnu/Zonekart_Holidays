
import React, { useState, useRef, useEffect } from 'react';
import { Input } from "@/components/ui/input";
import { MapPin } from 'lucide-react';
import { filterCities, highlightMatch } from '@/data/cities';

interface CityAutocompleteProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  label?: string;
}

const CityAutocomplete = ({ value, onChange, placeholder = "City name", label = "Leaving From" }: CityAutocompleteProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [selectedIndex, setSelectedIndex] = useState(-1);
  const inputRef = useRef<HTMLInputElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (value.length > 0) {
      const filtered = filterCities(value);
      setSuggestions(filtered);
      setIsOpen(filtered.length > 0);
    } else {
      setSuggestions([]);
      setIsOpen(false);
    }
    setSelectedIndex(-1);
  }, [value]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onChange(e.target.value);
  };

  const handleSuggestionClick = (city: string) => {
    onChange(city);
    setIsOpen(false);
    inputRef.current?.focus();
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (!isOpen) return;

    switch (e.key) {
      case 'ArrowDown':
        e.preventDefault();
        setSelectedIndex(prev => (prev < suggestions.length - 1 ? prev + 1 : prev));
        break;
      case 'ArrowUp':
        e.preventDefault();
        setSelectedIndex(prev => (prev > 0 ? prev - 1 : prev));
        break;
      case 'Enter':
        e.preventDefault();
        if (selectedIndex >= 0 && selectedIndex < suggestions.length) {
          handleSuggestionClick(suggestions[selectedIndex]);
        }
        break;
      case 'Escape':
        setIsOpen(false);
        setSelectedIndex(-1);
        break;
    }
  };

  return (
    <div className="space-y-2 relative" ref={dropdownRef}>
      <label className="text-sm font-medium text-gray-700 flex items-center">
        <MapPin className="h-4 w-4 mr-1 text-zonekart-blue" />
        {label}
      </label>
      <div className="relative">
        <Input
          ref={inputRef}
          placeholder={placeholder}
          value={value}
          onChange={handleInputChange}
          onKeyDown={handleKeyDown}
          onFocus={() => {
            if (suggestions.length > 0) setIsOpen(true);
          }}
          className="border-gray-200 focus:border-zonekart-blue"
          autoComplete="off"
        />
        
        {isOpen && (
          <div className="absolute z-50 w-full mt-1 bg-white border border-gray-200 rounded-md shadow-lg max-h-60 overflow-auto">
            {suggestions.length > 0 ? (
              suggestions.map((city, index) => (
                <div
                  key={city}
                  className={`px-3 py-2 cursor-pointer text-sm transition-colors ${
                    index === selectedIndex
                      ? 'bg-zonekart-blue text-white'
                      : 'hover:bg-gray-100'
                  }`}
                  onClick={() => handleSuggestionClick(city)}
                  onMouseEnter={() => setSelectedIndex(index)}
                >
                  <div
                    dangerouslySetInnerHTML={{
                      __html: highlightMatch(city, value)
                    }}
                  />
                </div>
              ))
            ) : (
              <div className="px-3 py-2 text-sm text-gray-500">
                No cities found
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default CityAutocomplete;
