'use client';

import { useState } from 'react';
import { Recipe } from '@/types/types';

interface RecipeCardProps {
    recipe: Recipe;
    onEdit: (recipe: Recipe) => void;
    onDelete: (id: string) => void;
}

export default function RecipeCard({ recipe, onEdit, onDelete }: RecipeCardProps) {
    const [isExpanded, setIsExpanded] = useState(false);

    return (
        <div
            className={`recipe-card ${isExpanded ? 'expanded' : ''}`}
            onClick={() => setIsExpanded(!isExpanded)}
        >
            {/* Collapsed Header - Always Visible */}
            <div className="recipe-card-header">
                <div className="recipe-card-header-left">
                    <h3 className="recipe-card-title">{recipe.name}</h3>
                    {!isExpanded && (
                        <span className="recipe-card-preview">
                            {recipe.ingredients && `${recipe.ingredients.split('\n')[0]}...`}
                        </span>
                    )}
                </div>
                <div className="recipe-card-header-right">
                    {recipe.duration && (
                        <span className="recipe-card-duration">
                            ⏱️ {recipe.duration}
                        </span>
                    )}
                    <span className="recipe-card-expand-icon">
                        {isExpanded ? '▲' : '▼'}
                    </span>
                </div>
            </div>

            {/* Expanded Content */}
            {isExpanded && (
                <div className="recipe-card-body" onClick={(e) => e.stopPropagation()}>
                    {recipe.ingredients && (
                        <div className="recipe-card-section">
                            <div className="recipe-card-label">🥗 Malzemeler</div>
                            <p className="recipe-card-content">{recipe.ingredients}</p>
                        </div>
                    )}

                    {recipe.notes && (
                        <div className="recipe-card-section">
                            <div className="recipe-card-label">📝 Not</div>
                            <p className="recipe-card-notes">{recipe.notes}</p>
                        </div>
                    )}

                    <div className="recipe-card-actions">
                        <button
                            className="btn btn-secondary flex-1"
                            onClick={(e) => {
                                e.stopPropagation();
                                onEdit(recipe);
                            }}
                        >
                            ✏️ Düzenle
                        </button>
                        <button
                            className="btn btn-danger"
                            onClick={(e) => {
                                e.stopPropagation();
                                onDelete(recipe.id);
                            }}
                        >
                            🗑️
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}
