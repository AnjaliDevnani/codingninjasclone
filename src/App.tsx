import { useState } from "react";
import { Header } from "./components/Header";
import { HomePage } from "./components/HomePage";
import { CoursesPage } from "./components/CoursesPage";
import { CourseDetailPage } from "./components/CourseDetailPage";
import { StudentDashboard } from "./components/StudentDashboard";
import { Footer } from "./components/Footer";
import { AuthProvider } from "./contexts/AuthContext";

type Page = 'home' | 'courses' | 'course-detail' | 'dashboard' | 'practice';

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [selectedCourseId, setSelectedCourseId] = useState<string | null>(null);

  const handleNavigate = (page: string) => {
    setCurrentPage(page as Page);
    if (page !== 'course-detail') {
      setSelectedCourseId(null);
    }
  };

  const handleCourseSelect = (courseId: string) => {
    setSelectedCourseId(courseId);
    setCurrentPage('course-detail');
  };

  const handleBackToCourses = () => {
    setCurrentPage('courses');
    setSelectedCourseId(null);
  };

  const renderCurrentPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage onCourseSelect={handleCourseSelect} />;
      case 'courses':
        return <CoursesPage onCourseSelect={handleCourseSelect} />;
      case 'course-detail':
        return selectedCourseId ? (
          <CourseDetailPage 
            courseId={selectedCourseId} 
            onBack={handleBackToCourses}
          />
        ) : (
          <CoursesPage onCourseSelect={handleCourseSelect} />
        );
      case 'dashboard':
        return <StudentDashboard onCourseSelect={handleCourseSelect} />;
      case 'practice':
        return (
          <div className="min-h-screen bg-gray-50 flex items-center justify-center">
            <div className="text-center">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Practice Page</h2>
              <p className="text-gray-600">Coming Soon!</p>
            </div>
          </div>
        );
      default:
        return <HomePage onCourseSelect={handleCourseSelect} />;
    }
  };

  return (
    <AuthProvider>
      <div className="min-h-screen bg-white">
        <Header currentPage={currentPage} onNavigate={handleNavigate} />
        {renderCurrentPage()}
      </div>
    </AuthProvider>
  );
}