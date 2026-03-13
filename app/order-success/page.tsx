export default function OrderSuccessPage({ searchParams }: { searchParams: { orderId?: string } }) {
  return (
    <div className="space-y-3">
      <h1 className="text-2xl font-semibold">Order received</h1>
      <p>Your pickup order is in queue.</p>
      <p className="font-mono text-sm">Order ID: {searchParams.orderId ?? 'n/a'}</p>
    </div>
  );
}
