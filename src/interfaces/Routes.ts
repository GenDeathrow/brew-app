interface Route {
    path: string;
    render: () => string;
    init?: () => void;
    destroy?: () => void;

    roles?: string[];
}