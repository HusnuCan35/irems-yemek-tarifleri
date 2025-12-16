'use client';

import { useState, useEffect, useCallback } from 'react';
import { Recipe } from '@/types/types';

const STORAGE_KEY = 'irems-recipes';

export function useRecipes() {
    const [recipes, setRecipes] = useState<Recipe[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const stored = localStorage.getItem(STORAGE_KEY);
        if (stored) {
            try {
                setRecipes(JSON.parse(stored));
            } catch {
                setRecipes([]);
            }
        }
        setIsLoading(false);
    }, []);

    useEffect(() => {
        if (!isLoading) {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(recipes));
        }
    }, [recipes, isLoading]);

    const addRecipe = useCallback((recipe: Omit<Recipe, 'id' | 'createdAt'>) => {
        const newRecipe: Recipe = {
            ...recipe,
            id: crypto.randomUUID(),
            createdAt: new Date().toISOString(),
        };
        setRecipes((prev) => [newRecipe, ...prev]);
    }, []);

    const updateRecipe = useCallback((id: string, updates: Partial<Recipe>) => {
        setRecipes((prev) =>
            prev.map((recipe) =>
                recipe.id === id ? { ...recipe, ...updates } : recipe
            )
        );
    }, []);

    const deleteRecipe = useCallback((id: string) => {
        setRecipes((prev) => prev.filter((recipe) => recipe.id !== id));
    }, []);

    return {
        recipes,
        isLoading,
        addRecipe,
        updateRecipe,
        deleteRecipe,
    };
}
