/**
 * Entité représentant un projet du portfolio.
 */
export interface Project {
    id: string;
    title: string;
    description: string;
    image: string;
    tags: string[];
    demoUrl?: string;
    githubUrl?: string;
    isPrivate?: boolean;
    featured?: boolean;
    gallery?: { type: 'image' | 'video', src: string }[];
    /** Format des vignettes de la galerie : vertical par défaut, paysage pour les captures d'écran larges. */
    galleryLayout?: 'portrait' | 'landscape';
    features?: string[];
    longDescription?: string;
    stackDetails?: { category: string, items: string[] }[];
    /** Choix techniques marquants, invisibles à l'usage. Textes dans les fichiers de langue. */
    engineering?: { title: string, detail: string }[];
    /** Justification de l'usage de chaque technologie (clé = tag). */
    tagJustifications?: Record<string, string>;
    credentials?: { role: string, email: string }[];
    downloadUrl?: string;
    downloadSize?: string;
    hidden?: boolean;
}
