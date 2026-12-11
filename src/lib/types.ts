export interface Heading {
    depth: number;
    text: string;
}

export interface Topic {
    id: string;
    slug: string;
    module: string;
    title: string;
    description: string;
    difficulty: string;
    kernelVersion: string | null;
    lastUpdated: string | null;
    objectives: string[];
    related: string[];
    references: string[];
    headings: Heading[];
}

export interface Module {
    slug: string;
    number: string;
    title: string;
    description: string;
    level: string;
    topics: Topic[];
}
