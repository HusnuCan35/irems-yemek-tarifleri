'use client';

import { useState, useEffect } from 'react';
import { Recipe } from '@/types/types';

interface RecipeModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSave: (recipe: Omit<Recipe, 'id' | 'createdAt'>) => void;
    onUpdate?: (id: string, recipe: Partial<Recipe>) => void;
    editingRecipe?: Recipe | null;
}

export default function RecipeModal({
    isOpen,
    onClose,
    onSave,
    onUpdate,
    editingRecipe,
}: RecipeModalProps) {
    const [name, setName] = useState('');
    const [ingredients, setIngredients] = useState('');
    const [duration, setDuration] = useState('');
    const [notes, setNotes] = useState('');

    useEffect(() => {
        if (editingRecipe) {
            setName(editingRecipe.name);
            setIngredients(editingRecipe.ingredients);
            setDuration(editingRecipe.duration);
            setNotes(editingRecipe.notes);
        } else {
            setName('');
            setIngredients('');
            setDuration('');
            setNotes('');
        }
    }, [editingRecipe, isOpen]);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        if (!name.trim()) return;

        if (editingRecipe && onUpdate) {
            onUpdate(editingRecipe.id, { name, ingredients, duration, notes });
        } else {
            onSave({ name, ingredients, duration, notes });
        }

        onClose();
    };

    if (!isOpen) return null;

    return (
        <div className="modal-overlay" onClick={onClose}>
            <div className="modal" onClick={(e) => e.stopPropagation()}>
                <div className="modal-header">
                    <h2 className="modal-title">
                        {editingRecipe ? '✏️ Tarifi Düzenle' : '➕ Yeni Tarif Ekle'}
                    </h2>
                    <button className="btn btn-ghost btn-icon" onClick={onClose}>
                        ✕
                    </button>
                </div>

                <form onSubmit={handleSubmit}>
                    <div className="modal-body">
                        <div className="form-group">
                            <label className="form-label" htmlFor="name">
                                🍳 Yemek Adı *
                            </label>
                            <input
                                id="name"
                                type="text"
                                className="form-input"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                placeholder="Örn: Mercimek Çorbası"
                                required
                                autoFocus
                            />
                        </div>

                        <div className="form-group">
                            <label className="form-label" htmlFor="ingredients">
                                🥗 Malzemeler ve Adetleri
                            </label>
                            <textarea
                                id="ingredients"
                                className="form-textarea"
                                value={ingredients}
                                onChange={(e) => setIngredients(e.target.value)}
                                placeholder="Örn:
1 su bardağı kırmızı mercimek
1 adet soğan
2 diş sarımsak
..."
                                rows={4}
                            />
                        </div>

                        <div className="form-group">
                            <label className="form-label" htmlFor="duration">
                                ⏱️ Hazırlama Süresi
                            </label>
                            <input
                                id="duration"
                                type="text"
                                className="form-input"
                                value={duration}
                                onChange={(e) => setDuration(e.target.value)}
                                placeholder="Örn: 30 dk"
                            />
                        </div>

                        <div className="form-group">
                            <label className="form-label" htmlFor="notes">
                                📝 Notlar
                            </label>
                            <textarea
                                id="notes"
                                className="form-textarea"
                                value={notes}
                                onChange={(e) => setNotes(e.target.value)}
                                placeholder="Örn: Servisten önce limon sıkılabilir, yanında pilav ile servis edilir..."
                                rows={3}
                            />
                        </div>
                    </div>

                    <div className="modal-footer">
                        <button type="button" className="btn btn-secondary" onClick={onClose}>
                            İptal
                        </button>
                        <button type="submit" className="btn btn-primary">
                            {editingRecipe ? '💾 Kaydet' : '➕ Ekle'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
