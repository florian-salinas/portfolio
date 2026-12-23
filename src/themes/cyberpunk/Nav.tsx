import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Menu, X } from 'lucide-react'
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet'
import { cn } from '@/lib/utils'
import { LanguageSwitcher } from './LanguageSwitcher'

const SECTIONS = ['projects', 'skills', 'about', 'experience', 'contact'] as const

export function Nav() {
  const { t } = useTranslation()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
        scrolled
          ? 'bg-cp-black/85 backdrop-blur border-b border-cp-yellow/40'
          : 'bg-transparent',
      )}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 md:px-8 py-4">
        <a
          href="#top"
          className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.3em] text-cp-yellow"
        >
          <span className="text-cp-yellow/60">//</span>
          <span className="font-bold">F.SALINAS</span>
        </a>

        <nav className="hidden md:flex items-center gap-7">
          {SECTIONS.map((s) => (
            <a
              key={s}
              href={`#${s}`}
              className="font-mono text-xs uppercase tracking-widest text-cp-yellow/80 hover:text-cp-yellow transition-colors relative group"
            >
              {t(`nav.${s}`)}
              <span className="absolute -bottom-1 left-0 h-[2px] w-0 bg-cp-yellow transition-all group-hover:w-full" />
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <LanguageSwitcher />

          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger
              aria-label={t('nav.open_menu')}
              className="md:hidden cp-clip-corner inline-flex size-9 items-center justify-center border border-cp-yellow/60 text-cp-yellow hover:bg-cp-yellow hover:text-cp-black transition-colors"
            >
              <Menu className="size-4" aria-hidden />
            </SheetTrigger>
            <SheetContent
              side="right"
              className="bg-cp-black border-l border-cp-yellow/40 text-cp-yellow"
            >
              <SheetHeader className="border-b border-cp-yellow/20 pb-4">
                <SheetTitle className="font-mono text-xs uppercase tracking-[0.3em] text-cp-yellow">
                  // NAV
                </SheetTitle>
              </SheetHeader>
              <nav className="flex flex-col gap-4 p-6">
                {SECTIONS.map((s) => (
                  <a
                    key={s}
                    href={`#${s}`}
                    onClick={() => setOpen(false)}
                    className="font-mono text-lg uppercase tracking-widest hover:text-cp-yellow transition-colors"
                  >
                    <span className="text-cp-yellow/40 mr-2">[</span>
                    {t(`nav.${s}`)}
                    <span className="text-cp-yellow/40 ml-2">]</span>
                  </a>
                ))}
              </nav>
              <button
                aria-label={t('nav.close_menu')}
                onClick={() => setOpen(false)}
                className="absolute top-4 right-4 text-cp-yellow/80 hover:text-cp-yellow"
              >
                <X className="size-5" aria-hidden />
              </button>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  )
}
