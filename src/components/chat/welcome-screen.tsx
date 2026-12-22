import { Sparkles } from "lucide-react";

export function WelcomeScreen() {
  return (
    <div className="flex flex-col items-center justify-center h-full px-6 text-center select-none">
      <div className="mb-6 size-14 rounded-2xl bg-primary-light flex items-center justify-center">
        <Sparkles className="size-7 text-primary" />
      </div>
      <h1 className="text-2xl font-semibold text-foreground mb-3 tracking-tight">
        Разберём вашу встречу
      </h1>
      <p className="text-muted-foreground text-base max-w-sm leading-relaxed">
        Вставьте стенограмму, и я выделю главное, договорённости и задачи
      </p>
    </div>
  );
}
