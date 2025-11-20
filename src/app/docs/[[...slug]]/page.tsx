export default function Docs({ params }: { params: { slug: string[] } }) {
    return (
        <main>
            { 
                 params.slug?<h1>Docs {params.slug.join(' / ')}</h1> :'docs123'
            }
        </main>
    );
}