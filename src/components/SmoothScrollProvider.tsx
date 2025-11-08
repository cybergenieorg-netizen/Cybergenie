import React, { useEffect } from 'react';

interface SmoothScrollProviderProps {
  children: React.ReactNode;
}

const SmoothScrollProvider: React.FC<SmoothScrollProviderProps> = ({ children }) => {
  useEffect(() => {
    // Enhanced smooth scrolling implementation
    const smoothScrollTo = (target: Element, duration: number = 1000) => {
      const targetPosition = target.getBoundingClientRect().top + window.pageYOffset;
      const startPosition = window.pageYOffset;
      const distance = targetPosition - startPosition;
      let startTime: number | null = null;

      const animation = (currentTime: number) => {
        if (startTime === null) startTime = currentTime;
        const timeElapsed = currentTime - startTime;
        const progress = Math.min(timeElapsed / duration, 1);

        // Easing function for smooth animation
        const easeInOutCubic = progress < 0.5 
          ? 4 * progress * progress * progress 
          : 1 - Math.pow(-2 * progress + 2, 3) / 2;

        window.scrollTo(0, startPosition + distance * easeInOutCubic);

        if (timeElapsed < duration) {
          requestAnimationFrame(animation);
        }
      };

      requestAnimationFrame(animation);
    };

    // Handle smooth scrolling for anchor links
    const handleSmoothScroll = (e: Event) => {
      const target = e.target as HTMLAnchorElement;
      if (target.tagName === 'A' && target.getAttribute('href')?.startsWith('#')) {
        e.preventDefault();
        const targetId = target.getAttribute('href')?.substring(1);
        const targetElement = document.getElementById(targetId || '');
        
        if (targetElement) {
          smoothScrollTo(targetElement, 800);
        }
      }
    };

    // Add event listeners for smooth scrolling
    document.addEventListener('click', handleSmoothScroll);

    // Smooth scroll to top functionality
    const scrollToTop = () => {
      smoothScrollTo(document.body, 600);
    };

    // Add scroll to top button
    const scrollButton = document.createElement('button');
    scrollButton.innerHTML = '↑';
    scrollButton.className = 'fixed bottom-6 left-6 w-12 h-12 bg-indigo-600 text-white rounded-full shadow-lg hover:bg-indigo-700 transition-all duration-300 z-40 opacity-0 pointer-events-none';
    scrollButton.style.fontSize = '20px';
    scrollButton.style.fontWeight = 'bold';
    scrollButton.onclick = scrollToTop;
    document.body.appendChild(scrollButton);

    // Show/hide scroll to top button
    const handleScroll = () => {
      if (window.pageYOffset > 300) {
        scrollButton.style.opacity = '1';
        scrollButton.style.pointerEvents = 'auto';
      } else {
        scrollButton.style.opacity = '0';
        scrollButton.style.pointerEvents = 'none';
      }
    };

    window.addEventListener('scroll', handleScroll);

    // Cleanup
    return () => {
      document.removeEventListener('click', handleSmoothScroll);
      window.removeEventListener('scroll', handleScroll);
      if (document.body.contains(scrollButton)) {
        document.body.removeChild(scrollButton);
      }
    };
  }, []);

  return <>{children}</>;
};

export default SmoothScrollProvider;