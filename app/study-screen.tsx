import type { ReactNode } from "react";
import "./study-screen.css";

export function StudyScreen({ title, description, children }: {
  title: string;
  description?: string;
  children: ReactNode;
}) {
  return (
    <main className="shell study-screen">
      <div className="study-screen-title">
        <h1>{title}</h1>
        {description && <p>{description}</p>}
      </div>
      {children}
    </main>
  );
}

export function StudyDataUnavailable({ message }: { message: string }) {
  return <p role="alert" className="study-data-unavailable">학습 기록을 불러오지 못했습니다. {message}</p>;
}
