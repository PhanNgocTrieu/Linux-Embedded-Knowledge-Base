import type { ComponentPropsWithoutRef } from 'react';
import { Link } from 'react-router-dom';
import { CodeBlock } from '@/components/CodeBlock/CodeBlock';
import { MermaidDiagram } from '@/components/MermaidDiagram/MermaidDiagram';
import { Callout } from '@/components/Common/Callout';

function Anchor({ href = '', children, ...rest }: ComponentPropsWithoutRef<'a'>) {
    if (href.startsWith('/')) {
        return (
            <Link to={href} {...rest}>
                {children}
            </Link>
        );
    }
    if (href.startsWith('#')) {
        return (
            <a href={href} {...rest}>
                {children}
            </a>
        );
    }
    return (
        <a href={href} target="_blank" rel="noreferrer" {...rest}>
            {children}
        </a>
    );
}

function Table(props: ComponentPropsWithoutRef<'table'>) {
    return (
        <div className="table-wrap my-5 overflow-x-auto">
            <table {...props} />
        </div>
    );
}

export const mdxComponents = {
    pre: CodeBlock,
    a: Anchor,
    table: Table,
    Mermaid: MermaidDiagram,
    Callout,
};
