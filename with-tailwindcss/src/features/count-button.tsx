import { useReducer } from "react"

export const CountButton = () => {
  const [count, increase] = useReducer((c) => c + 1, 0)

  return (
    <button
      onClick={() => increase()}
      type="button"
      className="extenso:flex extenso:flex-row extenso:items-center extenso:px-4 extenso:py-2 extenso:text-sm extenso:rounded-lg extenso:transition-all extenso:border-none
      extenso:shadow-lg extenso:hover:shadow-md
      extenso:active:scale-105 extenso:bg-slate-50 extenso:hover:bg-slate-100 extenso:text-slate-800 extenso:hover:text-slate-900">
      Count:
      <span className="extenso:inline-flex extenso:items-center extenso:justify-center extenso:w-8 extenso:h-4 extenso:ml-2 extenso:text-xs extenso:font-semibold extenso:rounded-full">
        {count}
      </span>
    </button>
  )
}
