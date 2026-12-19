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
   * CV PDFs in /public. While `en` is empty, the English page links the
   * German CV and labels it as German. Add 'CV_Ahmed_Achour.pdf' once it exists.
   */
  cv: { de: 'Lebenslauf_Ahmed_Achour.pdf', en: '' } as Record<'de' | 'en', string>,
  showCv: true,

  /** Optional profile links, e.g. { label: 'LinkedIn', href: 'https://…' } */
  links: [
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/ahmed-achour-1b99903a6' },
  ] as { label: string; href: string }[],
};
