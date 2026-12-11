import { Link } from 'react-router-dom';

export function NotFound() {
    return (
        <div className="mx-auto max-w-xl px-4 py-24 text-center">
            <p className="font-mono text-sm text-sky-600">404</p>
            <h1 className="mt-2 text-2xl font-bold">Page not found</h1>
            <p className="mt-2 text-slate-600 dark:text-slate-400">
                The topic you are looking for does not exist or has moved.
            </p>
            <Link
                to="/docs"
                className="mt-6 inline-block rounded-md bg-sky-600 px-4 py-2 text-sm font-medium text-white hover:bg-sky-700"
            >
                Browse documentation
            </Link>
        </div>
    );
}
