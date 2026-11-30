import { useEffect, useState } from 'react';
import type { NavigationLink } from '../types/portfolio';
export function useActiveSection(links: readonly NavigationLink[]) {
    const [activeSection, setActiveSection] = useState('');
    useEffect(() => {
        const observer = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting)
                    setActiveSection(entry.target.id);
            });
        }, { rootMargin: '-20% 0px -50% 0px' });
        links.forEach(({ id }) => {
            const section = document.getElementById(id);
            if (section)
                observer.observe(section);
        });
        return () => observer.disconnect();
    }, [links]);
    return activeSection;
}
