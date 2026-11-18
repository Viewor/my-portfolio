import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { MotionConfig } from 'motion/react';
import { ThemeProvider } from './Components/ThemeContext';
import Portfolio, { HomePage, AboutPage, ProjectsPage, ProjectPage, ExpertisePage, ContactPage, NotFoundPage } from './portfolio/Portfolio';
import './portfolio/portfolio.css';
export default function App() {
    return <ThemeProvider><MotionConfig reducedMotion="user"><BrowserRouter><Routes>
    <Route element={<Portfolio />}>
      <Route index element={<HomePage />}/>
      <Route path="about" element={<AboutPage />}/>
      <Route path="projects" element={<ProjectsPage />}/>
      <Route path="projects/:slug" element={<ProjectPage />}/>
      <Route path="services" element={<ExpertisePage />}/>
      <Route path="contact" element={<ContactPage />}/>
      <Route path="*" element={<NotFoundPage />}/>
    </Route>
  </Routes></BrowserRouter></MotionConfig></ThemeProvider>;
}
