
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Twitter, Linkedin, Github, Mail } from 'lucide-react'
import { Logo } from '@/components/Logo'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { toast } from 'sonner'

const footerLinks: Record<string, { label: string; href: string }[]> = {
  Product: [
    { label: 'Features', href: '#features' },
    { label: 'Integrations', href: '/dashboard/integrations' },
    { label: 'Book a demo', href: '/book' },
  ],
  Company: [
    { label: 'About', href: '#' },
    { label: 'Blog', href: '#' },
    { label: 'Careers', href: '#' },
  ],
  Resources: [
    { label: 'Help Center', href: '#' },
    { label: 'Dashboard', href: '/dashboard' },
    { label: 'Appointments', href: '/dashboard/appointments' },
  ],
}

export function Footer() {
  const [email, setEmail] = useState('')

  const subscribe = (e: React.FormEvent) => {
    e.preventDefault()
    if (!email.trim()) {
      toast.error('Enter your email')
      return
    }
    toast.success('Subscribed to NUMEET updates!')
    setEmail('')
  }

  return (
    <footer id="resources" className="border-t bg-card/50 py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <Logo />
            <p className="mt-4 max-w-sm text-sm text-muted-foreground">Premium meeting scheduling for modern teams.</p>
            <div className="mt-6 flex gap-3">
              {[
                { Icon: Twitter, href: 'https://twitter.com' },
                { Icon: Linkedin, href: 'https://linkedin.com' },
                { Icon: Github, href: 'https://github.com' },
                { Icon: Mail, href: 'mailto:hello@numeet.io' },
              ].map(({ Icon, href }, i) => (
                <a
                  key={i}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-10 w-10 items-center justify-center rounded-lg border transition-colors hover:bg-muted"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="font-semibold">{title}</h4>
              <ul className="mt-4 space-y-2">
                {links.map((link) => (
                  <li key={link.label}>
                    {link.href.startsWith('/') ? (
                      <Link to={link.href} className="text-sm text-muted-foreground hover:text-foreground">
                        {link.label}
                      </Link>
                    ) : (
                      <a href={link.href} className="text-sm text-muted-foreground hover:text-foreground">
                        {link.label}
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <form
          onSubmit={subscribe}
          className="mt-12 flex flex-col gap-6 border-t pt-8 md:flex-row md:items-center md:justify-between"
        >
          <div className="flex w-full max-w-md flex-col gap-2 sm:flex-row sm:flex-1">
            <Input
              placeholder="Enter your email"
              className="flex-1"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <Button type="submit" variant="gradient">
              Subscribe
            </Button>
          </div>
          <p className="text-sm text-muted-foreground">© 2026 NUMEET. All rights reserved.</p>
        </form>
      </div>
    </footer>
  )
}
