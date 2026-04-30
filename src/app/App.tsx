import { useState, useEffect, useCallback } from "react";
import { Navigation, type Page } from "./components/Navigation";
import { PageContent } from "./components/PageContent";
import { DashboardContent } from "./components/DashboardContent";
import { CommandKSearch } from "./components/CommandKSearch";

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>("dashboard");
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [expandRequest, setExpandRequest] = useState(0);
  const [sidebarExpanded, setSidebarExpanded] = useState(false);

  const handleNavigate = (page: Page) => {
    setCurrentPage(page);
  };

  const handleNavigateAndExpand = (page: Page) => {
    setCurrentPage(page);
    setExpandRequest((prev) => prev + 1);
  };

  const handleOpenSearch = useCallback(() => {
    setIsSearchOpen(true);
  }, []);

  const handleCloseSearch = useCallback(() => {
    setIsSearchOpen(false);
  }, []);

  const handleSearchNavigate = useCallback((page: Page) => {
    setCurrentPage(page);
    setIsSearchOpen(false);
  }, []);

  // Cmd+K / Ctrl+K keyboard shortcut
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setIsSearchOpen(prev => !prev);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <div className="flex flex-col lg:flex-row size-full overflow-hidden">
      <Navigation currentPage={currentPage} onNavigate={handleNavigate} onOpenSearch={handleOpenSearch} expandRequest={expandRequest} isExpanded={sidebarExpanded} onSetExpanded={setSidebarExpanded} />
      {currentPage === "dashboard" ? (
        <DashboardContent onNavigate={handleNavigateAndExpand} onOpenSearch={handleOpenSearch} />
      ) : (
        <PageContent page={currentPage} sidebarExpanded={sidebarExpanded} onToggleSidebar={() => setSidebarExpanded(prev => !prev)} />
      )}
      <CommandKSearch
        isOpen={isSearchOpen}
        onClose={handleCloseSearch}
        onNavigate={handleSearchNavigate}
      />
    </div>
  );
}