import React from "react";

interface HeadProps {
    title?: string;
}

function Head(props: HeadProps): null {
    React.useEffect(() => {
        document.title = props.title || "my portfolio";
    }, [props.title]);

    return null;
}

export default Head;
