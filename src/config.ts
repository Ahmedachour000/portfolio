/**
 * Site settings: what is shown publicly.
 *
 * Contact data is only rendered when the matching `show*` flag is true.
 * Anything in this file ends up in the public repository, even when its flag
 * is off. Email, phone and CV were approved for publication in December 2026.
 */
export const site = {
  name: 'Ahmed Achour',
  location: 'Berlin',

  email: 'achourahmed2000@gmail.com',
  showEmail: true,

  phone: '+49 177 2642096',
  showPhone: true,

  /**
   * CV PDFs in /public, built from cv/lebenslauf_de.tex and cv/cv_en.tex.
   * If `en` is empty, the English page links the German CV and labels it German.
   */
  cv: { de: 'Lebenslauf_Ahmed_Achour.pdf', en: 'CV_Ahmed_Achour.pdf' } as Record<'de' | 'en', string>,
  showCv: true,

  /** Optional profile links, e.g. { label: 'LinkedIn', href: 'https://…' } */
  links: [
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/ahmed-achour-' },
  ] as { label: string; href: string }[],
};
