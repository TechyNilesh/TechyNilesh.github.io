export default function StatusMsg({ msg }: { msg: string }) {
  if (!msg) return null;
  const isErr = msg.toLowerCase().includes('error') || msg.toLowerCase().includes('fail');
  return (
    <div className={`text-sm px-3 py-1.5 rounded ${isErr ? 'bg-destructive/10 text-destructive' : 'bg-primary/10 text-primary'}`}>
      {msg}
    </div>
  );
}
