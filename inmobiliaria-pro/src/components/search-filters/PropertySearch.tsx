'use client';

import { useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { Input } from '../ui/input';
import { Button } from '../ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Card, CardContent } from '../ui/card';

export function PropertySearch() {
  const router = useRouter();
  const searchParams = useSearchParams();
  
  const [filters, setFilters] = useState<{
    location: string;
    type: string;
    minPrice: string;
    maxPrice: string;
  }>({
    location: searchParams.get('location') || '',
    type: searchParams.get('type') || 'VENTA',
    minPrice: searchParams.get('minPrice') || '',
    maxPrice: searchParams.get('maxPrice') || '',
  });

  const handleSearch = () => {
    const params = new URLSearchParams();
    Object.entries(filters).forEach(([key, value]) => {
      if (value) params.set(key, value);
    });
    router.push(`/propiedades?${params.toString()}`);
  };

  return (
    <Card className="w-full bg-white/80 backdrop-blur-md shadow-xl border-none">
      <CardContent className="p-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Input 
            placeholder="Ubicación (Ciudad, Barrio...)" 
            value={filters.location}
            onChange={(e) => setFilters({...filters, location: e.target.value})}
            className="h-12"
          />
          
          <Select 
            value={filters.type} 
            onValueChange={(val) => setFilters({...filters, type: val ?? ''})}
          >
            <SelectTrigger className="h-12">
              <SelectValue placeholder="Tipo" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="VENTA">En Venta</SelectItem>
              <SelectItem value="ALQUILER">En Alquiler</SelectItem>
            </SelectContent>
          </Select>

          <div className="flex gap-2">
            <Input 
              type="number" 
              placeholder="Precio Min" 
              value={filters.minPrice}
              onChange={(e) => setFilters({...filters, minPrice: e.target.value})}
              className="h-12"
            />
            <Input 
              type="number" 
              placeholder="Precio Max" 
              value={filters.maxPrice}
              onChange={(e) => setFilters({...filters, maxPrice: e.target.value})}
              className="h-12"
            />
          </div>

          <Button onClick={handleSearch} className="h-12 text-lg font-bold bg-blue-600 hover:bg-blue-700 text-white">
            Buscar Propiedades
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
