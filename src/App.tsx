import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { ThemeProvider } from '@/hooks/useTheme';
import { ProgressProvider } from '@/hooks/useProgress';
import { SiteLayout } from '@/layouts/SiteLayout';
import { DocsLayout } from '@/layouts/DocsLayout';
import { HomePage } from '@/pages/Home/HomePage';
import { DocsIndex } from '@/pages/Documentation/DocsIndex';
import { ModulePage } from '@/pages/Documentation/ModulePage';
import { TopicPage } from '@/pages/Documentation/TopicPage';
import { ProgressPage } from '@/pages/LearningProgress/ProgressPage';
import { BookmarksPage } from '@/pages/Bookmarks/BookmarksPage';
import { AboutPage } from '@/pages/About/AboutPage';
import { NotFound } from '@/pages/NotFound';

export function App() {
    return (
        <ThemeProvider>
            <ProgressProvider>
                <BrowserRouter basename={import.meta.env.BASE_URL.replace(/\/$/, '')}>
                    <Routes>
                        <Route element={<SiteLayout />}>
                            <Route index element={<HomePage />} />
                            <Route path="progress" element={<ProgressPage />} />
                            <Route path="bookmarks" element={<BookmarksPage />} />
                            <Route path="about" element={<AboutPage />} />
                        </Route>
                        <Route path="docs" element={<DocsLayout />}>
                            <Route index element={<DocsIndex />} />
                            <Route path=":module" element={<ModulePage />} />
                            <Route path=":module/:topic" element={<TopicPage />} />
                        </Route>
                        <Route element={<SiteLayout />}>
                            <Route path="*" element={<NotFound />} />
                        </Route>
                    </Routes>
                </BrowserRouter>
            </ProgressProvider>
        </ThemeProvider>
    );
}
