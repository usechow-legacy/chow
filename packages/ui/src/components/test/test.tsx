type Props = {
  children: React.ReactNode;
};

export function Test({ children }: Props) {
  return (
    <div className="ui-w-full ui-flex ui-items-center ui-justify-center ui-text-red-500">
      {children}
    </div>
  );
}
