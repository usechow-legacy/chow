type Props = {
  children: React.ReactNode;
};

export function Test({ children }: Props) {
  return (
    <div className="w-full flex items-center justify-center text-red-500">
      {children}
    </div>
  );
}
