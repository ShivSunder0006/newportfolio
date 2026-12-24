// Section opener: mono index + label, heading, optional one-line intro. Layout is up to the section.
const SectionHeading = ({ index, eyebrow, children, id, aside, className = '' }) => (
    <header className={className}>
        <p className="eyebrow mb-4 flex items-center gap-3 text-accent">
            <span className="tabular-nums">{index}</span>
            <span className="h-px w-8 bg-accent/50" aria-hidden="true" />
            <span className="text-muted">{eyebrow}</span>
        </p>
        <h2 id={id} className="h2">{children}</h2>
        {aside && <p className="mt-4 max-w-xl text-base text-muted md:text-lg">{aside}</p>}
    </header>
);

export default SectionHeading;
