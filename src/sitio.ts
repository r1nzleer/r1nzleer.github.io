// Datos generales del blog. Edita aquí el nombre, los textos y los enlaces.
export const sitio = {
  nombre: 'r1nzleer',
  descripcion: 'Ciberseguridad, cosas personales y lo que me interese.',
  github: 'https://github.com/r1nzleer',
};

// Los temas del blog. El orden es el del menú.
export const temas = {
  personal: { nombre: 'Personal' },
  ciberseguridad: { nombre: 'Ciberseguridad' },
  otros: { nombre: 'Otros intereses' },
} as const;

export type Tema = keyof typeof temas;
