import "./bootstrap";
import "../css/app.css";

import { createInertiaApp } from "@inertiajs/react";
import { createRoot } from "react-dom/client";
import Layout from "./layouts/layout";

createInertiaApp({
  title: title => title ? `${title} - React.JS` : 'React.JS',
    resolve: (name) => {
        // Use lowercase 'pages' to match the actual folder: resources/js/pages/*.jsx
        const pages = import.meta.glob("./pages/**/*.jsx", { eager: true });
        let page = pages[`./pages/${name}.jsx`]; // load the correct page module

        // ensure a default layout is applied when the page doesn't provide one
        page.default.layout =
            page.default.layout || ((page) => <Layout children={page} />);

        return page;
    },

    setup({ el, App, props }) {
        createRoot(el).render(<App {...props} />);
    },

    progress: {
        color: "#4B5563",
        showSpinner: true,
    },
});
