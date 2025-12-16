'use client';

import { useState } from 'react';
import { useRecipes } from '@/hooks/useRecipes';
import { useSettings } from '@/hooks/useSettings';
import RecipeTable from '@/components/RecipeTable';
import RecipeModal from '@/components/RecipeModal';
import SettingsModal from '@/components/SettingsModal';
import { Recipe } from '@/types/types';

export default function Home() {
  const { recipes, isLoading, addRecipe, updateRecipe, deleteRecipe } = useRecipes();
  const { settings, isLoading: settingsLoading, updateSettings, resetSettings } = useSettings();

  const [isRecipeModalOpen, setIsRecipeModalOpen] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [editingRecipe, setEditingRecipe] = useState<Recipe | null>(null);

  const handleAddRecipe = () => {
    setEditingRecipe(null);
    setIsRecipeModalOpen(true);
  };

  const handleEditRecipe = (recipe: Recipe) => {
    setEditingRecipe(recipe);
    setIsRecipeModalOpen(true);
  };

  const handleDeleteRecipe = (id: string) => {
    if (window.confirm('Bu tarifi silmek istediğinize emin misiniz?')) {
      deleteRecipe(id);
    }
  };

  const handleCloseRecipeModal = () => {
    setIsRecipeModalOpen(false);
    setEditingRecipe(null);
  };

  if (isLoading || settingsLoading) {
    return (
      <div className="app-container">
        <div className="header">
          <div className="header-title">
            <span className="header-emoji">👩‍🍳</span>
            <h1>İrem&apos;in Yemek Tarifleri</h1>
          </div>
        </div>
        <div className="empty-state">
          <div className="skeleton" style={{ width: '100%', height: '200px' }} />
        </div>
      </div>
    );
  }

  return (
    <main className="app-container">
      {/* Header */}
      <header className="header">
        <div className="header-title">
          <span className="header-emoji">👩‍🍳</span>
          <h1>İrem&apos;in Yemek Tarifleri</h1>
        </div>
        <div className="header-actions">
          <button
            className="btn btn-ghost btn-icon"
            onClick={() => setIsSettingsOpen(true)}
            title="Ayarlar"
          >
            ⚙️
          </button>
        </div>
      </header>

      {/* Recipe Count */}
      {recipes.length > 0 && (
        <p style={{
          color: 'var(--text-secondary)',
          marginBottom: 'var(--spacing-lg)',
          fontSize: 'var(--font-size-sm)'
        }}>
          📚 Toplam {recipes.length} tarif
        </p>
      )}

      {/* Recipe Table/Cards */}
      <RecipeTable
        recipes={recipes}
        onEdit={handleEditRecipe}
        onDelete={handleDeleteRecipe}
      />

      {/* FAB Button */}
      <button
        className="fab"
        onClick={handleAddRecipe}
        title="Yeni Tarif Ekle"
      >
        +
      </button>

      {/* Recipe Modal */}
      <RecipeModal
        isOpen={isRecipeModalOpen}
        onClose={handleCloseRecipeModal}
        onSave={addRecipe}
        onUpdate={updateRecipe}
        editingRecipe={editingRecipe}
      />

      {/* Settings Modal */}
      <SettingsModal
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        settings={settings}
        onUpdate={updateSettings}
        onReset={resetSettings}
      />
    </main>
  );
}
