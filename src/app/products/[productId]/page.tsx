import { notFound } from 'next/navigation';

export default function Product({ params }: { params: { productId: string } }) {
    if (Number(params.productId) > 100) {
        notFound()
    }
    return (
        <main>
            <h1>Product {params.productId}</h1>
        </main>
    );
}