export function Button({ children, className = "", ...props }) {
  return (
    <button
      {...props}
      className={"px-4 py-2 rounded-lg bg-amber-600 text-white hover:opacity-95 " + className}
    >
      {children}
    </button>
  );
}
export function Input(props) {
  return <input {...props} className={"border rounded px-3 py-2 w-full " + (props.className||"")} />;
}
export function Textarea(props) {
  return <textarea {...props} className={"border rounded px-3 py-2 w-full " + (props.className||"")} />;
}
export function Card({ children, className = "" }) {
  return <div className={"border rounded-lg p-4 bg-white " + className}>{children}</div>;
}
export function CardHeader({ children }) {
  return <div className="font-semibold mb-2">{children}</div>;
}
export function CardContent({ children }) {
  return <div>{children}</div>;
}
