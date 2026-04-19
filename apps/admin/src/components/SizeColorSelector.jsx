
import React from 'react';
import { cn } from '@/lib/utils';

const SizeColorSelector = ({ sizes = [], colors = [], selectedSize, selectedColor, onSizeChange, onColorChange }) => {
  return (
    <div className="space-y-8">
      {colors && colors.length > 0 && (
        <div>
          <div className="flex items-center justify-between mb-4">
            <label className="text-sm font-medium text-foreground uppercase tracking-widest">Color</label>
            <span className="text-sm text-muted-foreground">{selectedColor || 'Select a color'}</span>
          </div>
          <div className="flex flex-wrap gap-3">
            {colors.map((color) => (
              <button
                key={color}
                onClick={() => onColorChange(color)}
                className={cn(
                  "w-10 h-10 rounded-full border-2 transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
                  selectedColor === color ? "border-primary scale-110" : "border-transparent hover:scale-105"
                )}
                style={{
                  backgroundColor: color.toLowerCase() === 'white' ? '#FFFFFF' :
                                 color.toLowerCase() === 'black' ? '#000000' :
                                 color.toLowerCase() === 'navy' ? '#000080' :
                                 color.toLowerCase() === 'red' ? '#FF0000' :
                                 color.toLowerCase() === 'gray' ? '#808080' :
                                 color.toLowerCase() === 'olive' ? '#808000' :
                                 color.toLowerCase() === 'beige' ? '#F5F5DC' : color,
                  boxShadow: color.toLowerCase() === 'white' ? 'inset 0 0 0 1px #E8E8E8' : 'none'
                }}
                aria-label={`Select color ${color}`}
                title={color}
              />
            ))}
          </div>
        </div>
      )}

      {sizes && sizes.length > 0 && (
        <div>
          <div className="flex items-center justify-between mb-4">
            <label className="text-sm font-medium text-foreground uppercase tracking-widest">Size</label>
            <button className="text-sm text-muted-foreground underline hover:text-foreground transition-colors">Size Guide</button>
          </div>
          <div className="flex flex-wrap gap-3">
            {sizes.map((size) => (
              <button
                key={size}
                onClick={() => onSizeChange(size)}
                className={cn(
                  "min-w-[3rem] h-12 px-4 flex items-center justify-center border transition-all duration-300 text-sm font-medium focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
                  selectedSize === size 
                    ? "border-primary bg-primary text-primary-foreground" 
                    : "border-border bg-transparent text-foreground hover:border-primary"
                )}
              >
                {size}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default SizeColorSelector;
