export default function Review({ params }: { params: { reviewId: string ,productId: string } }) {
    return (
        <main>
            <h1>Review {params.reviewId} for product {params.productId}</h1>
        </main>
    );
}