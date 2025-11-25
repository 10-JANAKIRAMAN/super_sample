import React from "react";

export function CardSkeleton() {
  return (
    <div className="card skeleton" aria-hidden>
      <div className="s-line s-title" />
      <div className="s-line s-body" />
    </div>
  );
}

export function TableSkeleton({ rows = 5 }: { rows?: number }) {
  return (
    <div className="table-skel">
      {Array.from({ length: rows }).map((_, i) => (
        <div key={i} className="table-skel-row">
          <div className="s-box" />
          <div className="s-box" />
          <div className="s-box" />
        </div>
      ))}
    </div>
  );
}
