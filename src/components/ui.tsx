import type { ReactNode } from "react"
import { FiGrid as IconGrid, FiBox as IconBox, FiUsers as IconUsers, FiMessageSquare as IconPost, FiSearch as IconSearch, FiLogOut as IconLogout, FiArrowLeft as IconArrowLeft, FiEye as IconEye, FiMenu as IconMenu, FiZap as IconSparkle } from "react-icons/fi"
import { FaStar as IconStar, FaHeart as IconHeart } from "react-icons/fa"

// Icons come from react-icons (https://react-icons.github.io/react-icons).
// To change an icon, swap the name on the left of "as" for any other icon from the same package.

export { IconGrid, IconBox, IconUsers, IconPost, IconSearch, IconLogout, IconArrowLeft, IconEye, IconMenu, IconSparkle, IconStar, IconHeart }

export function PageHeader({ title, subtitle, children }: { title: string; subtitle?: string; children?: ReactNode }) {
    return (
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
                <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">{title}</h1>
                {subtitle && <p className="mt-1.5 text-sm text-slate-500">{subtitle}</p>}
            </div>
            {children}
        </div>
    )
}

export function SearchBox({ value, onChange, placeholder }: { value: string; onChange: (v: string) => void; placeholder: string }) {
    return (
        <div className="relative w-full sm:w-80">
            <IconSearch className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
            <input type="text" placeholder={placeholder} value={value} onChange={(e) => onChange(e.target.value)} className="w-full rounded-xl border border-gray-300 bg-white py-3 pl-11 pr-4 text-sm outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100" />
        </div>
    )
}

export function ErrorNote({ message }: { message: string }) {
    return <div className="rounded-2xl border border-red-200 bg-red-50 p-4 text-sm font-medium text-red-600">{message}</div>
}

export function EmptyState({ text }: { text: string }) {
    return (
        <div className="rounded-2xl border border-indigo-100 bg-white shadow-sm flex flex-col items-center gap-2 p-12 text-center">
            <div className="grid h-12 w-12 place-items-center rounded-2xl bg-indigo-50 text-2xl"><IconSearch /></div>
            <p className="font-semibold text-slate-900">{text}</p>
            <p className="text-sm text-slate-500">Try a different search term.</p>
        </div>
    )
}

export function Stars({ value }: { value: number }) {
    return (
        <span className="inline-flex items-center gap-1 text-sm font-semibold text-slate-900">
            <IconStar className="text-amber-500" />{value.toFixed(1)}
        </span>
    )
}
