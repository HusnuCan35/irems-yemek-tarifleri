export interface Recipe {
  id: string;
  name: string;
  ingredients: string;
  duration: string;
  notes: string;
  createdAt: string;
}

export interface Settings {
  primaryColor: string;
  secondaryColor: string;
  accentColor: string;
  textColor: string;
  theme: 'light' | 'dark';
  fontSize: 'small' | 'medium' | 'large';
}
