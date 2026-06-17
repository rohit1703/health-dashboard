import { cn } from '@/lib/utils';
export function Card({className,...props}:React.HTMLAttributes<HTMLDivElement>){return <div className={cn('glass rounded-2xl p-5',className)} {...props}/>}
export function Badge({children,tone='neutral'}:{children:React.ReactNode;tone?:'neutral'|'good'|'warn'|'bad'}){const c={neutral:'bg-muted',good:'bg-emerald-500/15 text-emerald-600',warn:'bg-amber-500/15 text-amber-600',bad:'bg-rose-500/15 text-rose-600'}[tone];return <span className={cn('rounded-full px-2.5 py-1 text-xs font-medium',c)}>{children}</span>}
