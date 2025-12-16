'use client';

import { useState } from 'react';
import { Recipe } from '@/types/types';

interface RecipeTableProps {
    recipes: Recipe[];
    onEdit: (recipe: Recipe) => void;
    onDelete: (id: string) => void;
}

export default function RecipeTable({ recipes, onEdit, onDelete }: RecipeTableProps) {
    const [expandedId, setExpandedId] = useState<string | null>(null);

    if (recipes.length === 0) {
        return (
            <div className="empty-state">
                <div className="empty-state-emoji">🍽️</div>
                <h3>Henüz tarif eklenmemiş</h3>
                <p>İlk tarifinizi eklemek için aşağıdaki + butonuna tıklayın</p>
            </div>
        );
    }

    const toggleExpand = (id: string) => {
        setExpandedId(expandedId === id ? null : id);
    };

    return (
        <div className="recipe-table">
            {/* Table Header */}
            <div className="recipe-table-header">
                <span>🍳 Yemek Adı</span>
                <span>🥗 Malzemeler</span>
                <span>⏱️ Süre</span>
                <span>📝 Not</span>
            </div>

            {/* Table Rows */}
            {recipes.map((recipe) => (
                <div key={recipe.id} className="recipe-row-wrapper">
                    {/* Collapsed Row */}
                    <div
                        className={`recipe-table-row ${expandedId === recipe.id ? 'expanded' : ''}`}
                        onClick={() => toggleExpand(recipe.id)}
                    >
                        <span className="recipe-cell recipe-name">{recipe.name}</span>
                        <span className="recipe-cell recipe-ingredients">
                            {recipe.ingredients ? recipe.ingredients.split('\n')[0] : '-'}
                            {recipe.ingredients && recipe.ingredients.includes('\n') && '...'}
                        </span>
                        <span className="recipe-cell recipe-duration">{recipe.duration || '-'}</span>
                        <span className="recipe-cell recipe-notes">
                            {recipe.notes || '-'}
                        </span>
                        <span className="recipe-expand-icon">
                            {expandedId === recipe.id ? '▲' : '▼'}
                        </span>
                    </div>

                    {/* Expanded Content */}
                    {expandedId === recipe.id && (
                        <div className="recipe-expanded-content">
                            {recipe.ingredients && (
                                <div className="recipe-expanded-section">
                                    <div className="recipe-expanded-label">🥗 Tüm Malzemeler</div>
                                    <p className="recipe-expanded-text">{recipe.ingredients}</p>
                                </div>
                            )}

                            {recipe.notes && (
                                <div className="recipe-expanded-section">
                                    <div className="recipe-expanded-label">📝 Notlar</div>
                                    <p className="recipe-expanded-notes">{recipe.notes}</p>
                                </div>
                            )}

                            <div className="recipe-expanded-actions">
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
            ))}
        </div>
    );
}
