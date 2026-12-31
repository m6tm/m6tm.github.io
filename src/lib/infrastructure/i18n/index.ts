import { init, register, getLocaleFromNavigator, locale as localeStore, dictionary, addMessages, waitLocale } from 'svelte-i18n';
import { get } from 'svelte/store';
import type { Project } from '$lib/domain/entities/Project';
import en from './locales/en.json';

const defaultLocale = 'en';
const supportedLocales = ['fr', 'en', 'es'];

/**
 * Configuration de l'internationalisation.
 */
addMessages('en', en);
register('fr', () => import('./locales/fr.json'));
register('es', () => import('./locales/es.json'));

/**
 * Détecte la langue du navigateur et retourne une langue supportée.
 * Si la langue détectée n'est pas supportée, retourne l'anglais par défaut.
 */
function detectNavigatorLocale(): string {
    const navigatorLocale = getLocaleFromNavigator();
    if (!navigatorLocale) {
        return defaultLocale;
    }
    
    // Vérifie si la langue complète est supportée (ex: 'en-US')
    if (supportedLocales.includes(navigatorLocale)) {
        return navigatorLocale;
    }
    
    // Extrait le code de langue principal (ex: 'en' depuis 'en-US')
    const primaryLanguage = navigatorLocale.split('-')[0];
    if (supportedLocales.includes(primaryLanguage)) {
        return primaryLanguage;
    }
    
    return defaultLocale;
}

init({
    fallbackLocale: defaultLocale,
    initialLocale: defaultLocale, // Toujours commencer par la langue par défaut pour correspondre au contenu pré-rendu (SSR)
});

/**
 * Change la langue de l'application.
 * @param newLocale - Le code de la nouvelle langue (fr, en, es)
 */
export function setLocale(newLocale: string): void {
    localeStore.set(newLocale);
    if (typeof window !== 'undefined') {
        localStorage.setItem('locale', newLocale);
    }
}

/**
 * Récupère la langue stockée en localStorage.
 * Si aucune langue n'est stockée (première visite), détecte la langue du navigateur.
 * Si la langue détectée n'est pas supportée, retourne l'anglais par défaut.
 */
export function getStoredLocale(): string {
    if (typeof window !== 'undefined') {
        const stored = localStorage.getItem('locale');
        if (stored && supportedLocales.includes(stored)) {
            return stored;
        }
        // Première visite : détecte la langue du navigateur
        return detectNavigatorLocale();
    }
    return defaultLocale;
}

export { localeStore as locale, waitLocale };

/**
 * Récupère les données traduites d'un projet pour la locale courante.
 * @param projectId - L'identifiant du projet
 * @returns Les données traduites du projet ou undefined si non trouvées
 */
function getProjectData(projectId: string): Record<string, any> | undefined {
    const currentLocale = get(localeStore) || defaultLocale;
    const dict = get(dictionary) as Record<string, Record<string, any>> | undefined;

    const localeDict = dict?.[currentLocale];
    if (!localeDict) return undefined;

    const projectData = localeDict['projectData'] as Record<string, Record<string, any>> | undefined;
    if (!projectData) return undefined;

    return projectData[projectId];
}

/**
 * Récupère la traduction d'un projet depuis le dictionnaire.
 * @param projectId - L'identifiant du projet
 * @param field - Le champ à traduire (title, description, etc.)
 * @returns La traduction ou undefined si non trouvée
 */
function getProjectTranslation(projectId: string, field: string): string | undefined {
    const projectData = getProjectData(projectId);
    if (!projectData) return undefined;

    return projectData[field] as string | undefined;
}

/**
 * Récupère un tableau traduit depuis le dictionnaire.
 * @param projectId - L'identifiant du projet
 * @param field - Le champ tableau à traduire
 * @returns Le tableau traduit ou undefined si non trouvé
 */
function getProjectArrayTranslation(projectId: string, field: string): string[] | undefined {
    const projectData = getProjectData(projectId);
    if (!projectData) return undefined;

    return projectData[field] as string[] | undefined;
}

/**
 * Récupère les stackDetails traduits depuis le dictionnaire.
 * @param projectId - L'identifiant du projet
 * @returns Les stackDetails traduits ou undefined si non trouvé
 */
function getProjectStackDetailsTranslation(projectId: string): { category: string; items: string[] }[] | undefined {
    const projectData = getProjectData(projectId);
    if (!projectData) return undefined;

    return projectData['stackDetails'] as { category: string; items: string[] }[] | undefined;
}

/**
 * Récupère les points techniques marquants d'un projet depuis le dictionnaire.
 * @param projectId - L'identifiant du projet
 * @returns Les points techniques traduits ou undefined si non trouvés
 */
function getProjectEngineeringTranslation(projectId: string): { title: string; detail: string }[] | undefined {
    return getProjectData(projectId)?.['engineering'] as { title: string; detail: string }[] | undefined;
}

/**
 * Récupère les credentials traduits depuis le dictionnaire.
 * @param projectId - L'identifiant du projet
 * @returns Les credentials traduits ou undefined si non trouvé
 */
function getProjectCredentialsTranslation(projectId: string): { role: string }[] | undefined {
    const projectData = getProjectData(projectId);
    if (!projectData) return undefined;

    return projectData['credentials'] as { role: string }[] | undefined;
}

/**
 * Récupère les justifications des technologies traduites depuis le dictionnaire.
 * @param projectId - L'identifiant du projet
 * @returns Les justifications traduites ou undefined si non trouvées
 */
function getProjectTagJustificationsTranslation(projectId: string): Record<string, string> | undefined {
    const projectData = getProjectData(projectId);
    const fromProject = projectData?.['tagJustifications'] as Record<string, string> | undefined;
    if (fromProject) return fromProject;

    // Les justifications sont regroupées sous projectData.tagJustifications.<id> dans les fichiers de langue.
    const currentLocale = get(localeStore) || defaultLocale;
    const dict = get(dictionary) as Record<string, Record<string, any>> | undefined;
    const grouped = dict?.[currentLocale]?.['projectData']?.['tagJustifications'] as Record<string, Record<string, string>> | undefined;
    return grouped?.[projectId];
}

/**
 * Retourne un projet avec ses données traduites selon la locale courante.
 * @param project - Le projet source
 * @returns Le projet avec les champs traduits
 */
export function getTranslatedProject(project: Project): Project {
    const title = getProjectTranslation(project.id, 'title');
    const description = getProjectTranslation(project.id, 'description');
    const longDescription = getProjectTranslation(project.id, 'longDescription');
    const features = getProjectArrayTranslation(project.id, 'features');
    const stackDetails = getProjectStackDetailsTranslation(project.id);
    const credentials = getProjectCredentialsTranslation(project.id);
    const tagJustifications = getProjectTagJustificationsTranslation(project.id);

    const translatedCredentials = project.credentials?.map((credential, index) => ({
        ...credential,
        role: credentials?.[index]?.role || credential.role
    }));

    return {
        ...project,
        title: title || project.title,
        description: description || project.description,
        longDescription: longDescription || project.longDescription,
        features: features || project.features,
        stackDetails: stackDetails || project.stackDetails,
        engineering: getProjectEngineeringTranslation(project.id) || project.engineering,
        credentials: translatedCredentials || project.credentials,
        tagJustifications: tagJustifications || project.tagJustifications
    };
}
