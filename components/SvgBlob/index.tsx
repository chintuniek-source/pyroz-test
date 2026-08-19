import React from 'react';

interface SvgBlobProps {
    fill?: string;
    className?: string;
}

function SvgBlob(props: SvgBlobProps) {
    const { fill = '#F2F4F8', className } = props;
    return (
        <svg className={className} viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
            <path
                fill={fill}
                d="M45,-67.8C55.5,-63.3,59.2,-46,57.3,-31.6C55.3,-17.2,47.8,-5.7,47.6,8C47.4,21.8,54.7,37.7,51.4,48.3C48.1,58.8,34.2,63.9,19.9,68.3C5.7,72.6,-8.9,76.3,-17.6,69.4C-26.3,62.5,-29.2,45.1,-32.3,32.8C-35.4,20.5,-38.8,13.3,-41.2,5.2C-43.5,-3,-44.8,-12,-44,-22.6C-43.1,-33.2,-40,-45.3,-32.3,-51.1C-24.6,-56.8,-12.3,-56.2,2.5,-60.1C17.3,-63.9,34.5,-72.3,45,-67.8Z"
                transform="translate(100 100)"
            />
        </svg>
    );
}

export default SvgBlob;
