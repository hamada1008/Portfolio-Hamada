import navbarItems from "../Constants/navbarItems";

import { useEffect } from "react";
const idsToObserve = navbarItems.map((item) => item.name);

const useSectionObserver = (onElementVisible) => {
  useEffect(() => {
    if (!idsToObserve?.length) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            onElementVisible(entry.target.id);
          }
        });
      },
      { threshold: 0.75 }
    );

    idsToObserve.forEach((id) => {
      const section = document.getElementById(id);
      if (section) {
        observer.observe(section);
      }
    });
    return () => {
      observer.disconnect();
    };
  }, [onElementVisible]);
};

export default useSectionObserver;
