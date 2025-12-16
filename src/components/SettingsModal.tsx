'use client';

import { Settings } from '@/types/types';

interface SettingsModalProps {
    isOpen: boolean;
    onClose: () => void;
    settings: Settings;
    onUpdate: (updates: Partial<Settings>) => void;
    onReset: () => void;
}

export default function SettingsModal({
    isOpen,
    onClose,
    settings,
    onUpdate,
    onReset,
}: SettingsModalProps) {
    if (!isOpen) return null;

    return (
        <div className="modal-overlay" onClick={onClose}>
            <div className="modal" onClick={(e) => e.stopPropagation()}>
                <div className="modal-header">
                    <h2 className="modal-title">⚙️ Ayarlar</h2>
                    <button className="btn btn-ghost btn-icon" onClick={onClose}>
                        ✕
                    </button>
                </div>

                <div className="modal-body">
                    {/* Theme Toggle */}
                    <div className="settings-section">
                        <h3 className="settings-title">Tema</h3>
                        <div className="settings-option">
                            <span className="settings-option-label">
                                {settings.theme === 'dark' ? '🌙 Karanlık Mod' : '☀️ Aydınlık Mod'}
                            </span>
                            <div
                                className={`toggle ${settings.theme === 'dark' ? 'active' : ''}`}
                                onClick={() =>
                                    onUpdate({ theme: settings.theme === 'dark' ? 'light' : 'dark' })
                                }
                            >
                                <div className="toggle-knob" />
                            </div>
                        </div>
                    </div>

                    {/* Font Size */}
                    <div className="settings-section">
                        <h3 className="settings-title">Yazı Boyutu</h3>
                        <div className="font-size-selector">
                            {(['small', 'medium', 'large'] as const).map((size) => (
                                <button
                                    key={size}
                                    className={`font-size-option ${settings.fontSize === size ? 'active' : ''}`}
                                    onClick={() => onUpdate({ fontSize: size })}
                                >
                                    {size === 'small' && 'Küçük'}
                                    {size === 'medium' && 'Orta'}
                                    {size === 'large' && 'Büyük'}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Color Customization */}
                    <div className="settings-section">
                        <h3 className="settings-title">Renk Özelleştirme</h3>
                        <div className="color-picker-group">
                            <div className="color-picker-item">
                                <input
                                    type="color"
                                    className="color-picker-input"
                                    value={settings.textColor}
                                    onChange={(e) => onUpdate({ textColor: e.target.value })}
                                />
                                <span className="color-picker-label">Yazı</span>
                            </div>
                            <div className="color-picker-item">
                                <input
                                    type="color"
                                    className="color-picker-input"
                                    value={settings.primaryColor}
                                    onChange={(e) => onUpdate({ primaryColor: e.target.value })}
                                />
                                <span className="color-picker-label">Ana</span>
                            </div>
                            <div className="color-picker-item">
                                <input
                                    type="color"
                                    className="color-picker-input"
                                    value={settings.secondaryColor}
                                    onChange={(e) => onUpdate({ secondaryColor: e.target.value })}
                                />
                                <span className="color-picker-label">İkincil</span>
                            </div>
                            <div className="color-picker-item">
                                <input
                                    type="color"
                                    className="color-picker-input"
                                    value={settings.accentColor}
                                    onChange={(e) => onUpdate({ accentColor: e.target.value })}
                                />
                                <span className="color-picker-label">Vurgu</span>
                            </div>
                        </div>
                    </div>

                    {/* Reset Button */}
                    <div className="settings-section">
                        <button
                            className="btn btn-secondary"
                            onClick={onReset}
                            style={{ width: '100%' }}
                        >
                            🔄 Varsayılana Sıfırla
                        </button>
                    </div>
                </div>

                <div className="modal-footer">
                    <button className="btn btn-primary" onClick={onClose}>
                        ✓ Tamam
                    </button>
                </div>
            </div>
        </div>
    );
}
