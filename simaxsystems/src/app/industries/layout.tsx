export default function IndustriesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="w-full min-w-0 overflow-x-hidden [overflow-x:clip]">
      {children}
    </div>
  );
}
