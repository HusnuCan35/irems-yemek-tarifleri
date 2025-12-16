'use client';

import { useState, useEffect, useCallback } from 'react';
import { Settings } from '@/types/types';

const STORAGE_KEY = 'irems-settings';

const defaultSettings: Settings = {
    primaryColor: '#e11d48',
    secondaryColor: '#be185d',
    accentColor: '#f472b6',
    textColor: '#1f2937',
    theme: 'light',
    fontSize: 'medium',
};

export function useSettings() {
    const [settings, setSettings] = useState<Settings>(defaultSettings);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const stored = localStorage.getItem(STORAGE_KEY);
        if (stored) {
            try {
                setSettings({ ...defaultSettings, ...JSON.parse(stored) });
            } catch {
                setSettings(defaultSettings);
            }
        }
        setIsLoading(false);
    }, []);

    useEffect(() => {
        if (!isLoading) {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));

            // Apply CSS variables
            const root = document.documentElement;
            root.style.setProperty('--primary-color', settings.primaryColor);
            root.style.setProperty('--secondary-color', settings.secondaryColor);
            root.style.setProperty('--accent-color', settings.accentColor);
            root.style.setProperty('--text-primary', settings.textColor);
            root.setAttribute('data-theme', settings.theme);
            root.setAttribute('data-font-size', settings.fontSize);
        }
    }, [settings, isLoading]);

    const updateSettings = useCallback((updates: Partial<Settings>) => {
        setSettings((prev) => ({ ...prev, ...updates }));
    }, []);

    const resetSettings = useCallback(() => {
        setSettings(defaultSettings);
    }, []);

    return {
        settings,
        isLoading,
        updateSettings,
        resetSettings,
    };
}
