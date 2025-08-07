import React from 'react';

const navigation = [
  { name: 'Inicio', href: 'https://control.pacientequirurgico.com/' },
  { name: 'PQxD', href: 'https://www.pacientequirurgico.digital/' },
  { name: 'Info', href: 'https://contenido.pacientequirurgico.com/' },
  { name: 'Agente', href: 'https://agente.pacientequirurgico.com' },
  { name: 'TeleConsulta', href: 'https://calendar.app.google/JWYcJXgaS7xTE8QS7' },
];

export function Footer(): JSX.Element {
  return (
    <footer className="border-t border-neutral-200 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <nav
          className="flex w-full flex-col items-center justify-between space-y-4 border-b border-neutral-200 py-10 md:flex-row md:space-y-0"
          aria-label="Footer"
        >
          {navigation.map((item) => (
            <a key={item.name} href={item.href} className="text-lg text-neutral-500 hover:text-neutral-900">
              {item.name}
            </a>
          ))}
        </nav>
        <p className="py-12 text-center text-sm text-neutral-900">&copy; 2025 PQxD. Derechos Reservados.</p>
      </div>
    </footer>
  );
}
