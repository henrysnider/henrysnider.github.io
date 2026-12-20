export type MediaData = {
    type: "image" | "pdf" | "project"; 
    src: string;
    alt: string;
    description: string;
    zoom?: number;
    page?: number;
};

export type ShortItemData = {
    href: string;
    tooltip: string;
};

export type ItemData = {
    title: string;
    description: string;
    bullets: {
        title?: string;
        bullets?: string[];
    }[];
    media?: MediaData[];
};

export type PDFMetadata = {
    title: string;
    description: string
};