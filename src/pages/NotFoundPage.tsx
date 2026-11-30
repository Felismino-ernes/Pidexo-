import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Container } from '../components/common/Container';
import { getPageRoute } from '../config/routes.config';
import { useLanguage } from '../contexts/LanguageContext';
import { useSeo } from '../hooks/useSeo';

export default function NotFoundPage() {
  const { locale, t } = useLanguage();

  useSeo({
    title: `${t.notFound.title} — PIDEXO`,
    description: t.notFound.description,
    noIndex: true,
  });

  return (
    <section className="py-20">
      <Container>
        <div className="mx-auto max-w-md rounded-2xl border border-[#E7ECEA] bg-white p-8 text-center">
          <p className="text-sm font-semibold text-[#00A58F] tabular-nums">404</p>
          <h1 className="mt-2 text-2xl font-bold text-[#19283B]">
            {t.notFound.title}
          </h1>
          <p className="mt-2 text-sm text-[#4B5964]">{t.notFound.description}</p>
          <Link
            to={getPageRoute('home', locale)}
            className="mt-6 inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#19283B] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#243750]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>{t.notFound.backHome}</span>
          </Link>
        </div>
      </Container>
    </section>
  );
}

