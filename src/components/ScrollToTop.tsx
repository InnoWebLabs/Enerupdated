import { useLayoutEffect } from "react";
import { useLocation } from "react-router-dom";

export default function ScrollToTop(): null {
    // key changes on every link click, so a link to the current page also scrolls up.
    const { key, hash } = useLocation();
    useLayoutEffect(() => {
        // Hash links are scrolled by the page that owns the section.
        if (!hash) window.scrollTo(0, 0);
    }, [key, hash]);
    return null;
}
