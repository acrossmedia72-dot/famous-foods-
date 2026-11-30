/** Every navigation re-mounts this: a calm 200ms fade so content never pops (the diamond wipe covers the rest). */
export default function Template({ children }: { children: React.ReactNode }) {
  return <div style={{ animation: "page-in .5s var(--ease) both" }}><style>{`@keyframes page-in{from{opacity:0;transform:translateY(8px)}}`}</style>{children}</div>;
}
