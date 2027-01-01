import React from "react";

import { createRoot } from "react-dom/client";

const notice = React.createElement(

    "p",

    {
        style: {
            color: "blue",
            fontSize: "20px"
        }
    },

    "Notice: Your Web Engineering lab is scheduled for Monday."

);

const root = createRoot(document.getElementById("root"));

root.render(notice);