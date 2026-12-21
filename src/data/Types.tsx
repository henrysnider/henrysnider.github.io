export type MediaAssetData = {
    type: "image" | "pdf";
    src: string;
    alt: string;
    description: string;
    zoom?: number;
    page?: number;
};

export type MediaData = MediaAssetData | {
    type: "post";
    src: string;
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

export type PostData = {
    title: string;
    snapshot: MediaAssetData;
    media?: MediaData[];
    text: string[];
}