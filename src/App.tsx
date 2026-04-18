import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from '@/src/contexts/AuthContext';
import { LanguageProvider } from '@/src/contexts/LanguageContext';
import { ThemeProvider } from '@/src/contexts/ThemeContext';
import { MainLayout } from '@/src/components/MainLayout';
import { AdminLayout } from '@/src/components/AdminLayout';
import { AdminDashboard } from '@/src/pages/AdminDashboard';
import { HomePage } from '@/src/pages/HomePage';
import { PostsPage } from '@/src/pages/PostsPage';
import { Toaster } from '@/components/ui/sonner';

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export default function App() {
  return (
    <Router>
      <ThemeProvider>
        <LanguageProvider>
          <AuthProvider>
            <Routes>
              {/* Visitor Routes */}
              <Route path="/" element={<MainLayout><HomePage /></MainLayout>} />
              <Route path="/summaries" element={<MainLayout><PostsPage type="book-summary" /></MainLayout>} />
              <Route path="/reports" element={<MainLayout><div className="container py-20 text-center text-muted-foreground italic">Professional Reports coming soon...</div></MainLayout>} />
              <Route path="/articles" element={<MainLayout><PostsPage /></MainLayout>} />
              <Route path="/about" element={<MainLayout><div className="container py-20 text-center text-muted-foreground italic">About Mohammed Hersi coming soon...</div></MainLayout>} />
              <Route path="/contact" element={<MainLayout><div className="container py-20 text-center text-muted-foreground italic">Contact Page coming soon...</div></MainLayout>} />
              
              {/* Admin Routes */}
              <Route path="/admin" element={<AdminLayout><AdminDashboard /></AdminLayout>} />
            </Routes>
            <Toaster position="top-center" />
          </AuthProvider>
        </LanguageProvider>
      </ThemeProvider>
    </Router>
  );
}
