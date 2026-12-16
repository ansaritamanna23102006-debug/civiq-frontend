"use client";

import React, { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import {
  EmptyState,
  ErrorState,
  LoadingState,
  SourceAttribution,
  VerificationBadge,
} from "@/components/DataStates";
import { ArrowRightIcon, BookOpenIcon } from "@/components/Icons";
import { PageHeader, SectionHeading } from "@/components/UI";
import { formatCivicDate } from "@/services/indicatorService";
import { fetchNewsBySlug, fetchRelatedNews } from "@/services/newsService";

function isSafeImageSrc(url) {
  if (typeof url !== "string" || !url.trim()) return false;
  const trimmed = url.trim();
  if (trimmed.startsWith("/") && !trimmed.startsWith("//") && !trimmed.includes("..")) return true;
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === "http:" || parsed.protocol === "https:";
  } catch {
    return false;
  }
}

export default function NewsDetailPage() {
  const params = useParams();
  const slug = typeof params?.slug === "string" ? params.slug : "";

  const [article, setArticle] = useState(null);
  const [related, setRelated] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [reloadTick, setReloadTick] = useState(0);

  const loadArticle = useCallback(
    async (signal) => {
      if (!slug) return;
      setLoading(true);
      setError(null);
      try {
        const detailRes = await fetchNewsBySlug(slug, { signal });
        setArticle(detailRes?.article || null);

        try {
          const relatedRes = await fetchRelatedNews(slug, { signal });
          setRelated(Array.isArray(relatedRes?.articles) ? relatedRes.articles : []);
        } catch (relErr) {
          if (!signal?.aborted && relErr?.name !== "AbortError" && relErr?.code !== "ABORTED") {
            setRelated([]);
          }
        }
      } catch (err) {
        if (signal?.aborted || err?.name === "AbortError" || err?.code === "ABORTED") return;
        setError(err);
      } finally {
        if (!signal?.aborted) {
          setLoading(false);
        }
      }
    },
    [slug]
  );

  useEffect(() => {
    const controller = new AbortController();
    loadArticle(controller.signal);
    return () => controller.abort();
  }, [loadArticle, reloadTick]);

  if (loading) {
    return (
      <section className="civiq-section-sm">
        <div className="civiq-container" style={{ maxWidth: 880 }}>
          <LoadingState
            title="Loading article..."
            message="Retrieving verified report content and source attribution."
          />
        </div>
      </section>
    );
  }

  if (error) {
    const isNotFound = error.status === 404;
    return (
      <section className="civiq-section-sm">
        <div className="civiq-container" style={{ maxWidth: 880 }}>
          {isNotFound ? (
            <EmptyState
              title="Article not found"
              message="This article may have been archived, unpublished, or the link may be incorrect."
              actionHref="/news"
              actionLabel="Back to News & Current Affairs"
            />
          ) : (
            <ErrorState
              title="Unable to load article"
              message={error.message}
              details={error.details}
              status={error.status}
              onRetry={() => setReloadTick((t) => t + 1)}
            />
          )}
        </div>
      </section>
    );
  }

  if (!article) {
    return (
      <section className="civiq-section-sm">
        <div className="civiq-container" style={{ maxWidth: 880 }}>
          <EmptyState
            title="Article unavailable"
            message="No published article data was returned for this address."
            actionHref="/news"
            actionLabel="Browse All News"
          />
        </div>
      </section>
    );
  }

  const publishedDate = formatCivicDate(article.publishedAt || article.createdAt);
  const originalDate = formatCivicDate(article.originalPublishedAt);
  const paragraphs = String(article.content || "")
    .split(/\n{2,}|\r\n\r\n|\n/)
    .map((p) => p.trim())
    .filter(Boolean);

  return (
    <>
      <PageHeader
        kicker={article.category?.name || "CIVIQ Report"}
        title={article.title}
        description={article.summary}
        badge={
          <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "0.5rem" }}>
            <VerificationBadge status={article.verificationStatus} verifiedAt={article.verifiedAt} />
            {article.region && (
              <span className="civiq-badge civiq-badge-muted">
                {article.region}
                {article.state ? ` • ${article.state}` : ""}
              </span>
            )}
            {publishedDate && (
              <span className="civiq-badge civiq-badge-navy">Published: {publishedDate}</span>
            )}
            {article.isFeatured && <span className="civiq-badge civiq-badge-gold">Featured</span>}
          </div>
        }
        actions={
          <Link href="/news" className="btn-secondary btn-sm">
            &larr; All News
          </Link>
        }
      />

      <section className="civiq-section-sm">
        <div className="civiq-container" style={{ maxWidth: 940, display: "flex", flexDirection: "column", gap: "2rem" }}>
          {isSafeImageSrc(article.featuredImage) && (
            <div className="civiq-card" style={{ padding: 0, overflow: "hidden" }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={article.featuredImage}
                alt={article.imageAltText || article.title}
                style={{ width: "100%", maxHeight: 420, objectFit: "cover", display: "block" }}
              />
            </div>
          )}

          {/* Source Attribution Banner */}
          <div className="civiq-card-cream" style={{ padding: "1.1rem 1.35rem" }}>
            <SourceAttribution
              sourceName={article.sourceName}
              sourceUrl={article.sourceUrl}
              additionalSources={article.additionalSources}
              verificationStatus={article.verificationStatus}
              verifiedAt={article.verifiedAt}
              note={originalDate ? `Original publication: ${originalDate}` : undefined}
            />
          </div>

          {/* Main Article Body */}
          <article className="civiq-card" style={{ display: "flex", flexDirection: "column", gap: "1.15rem" }}>
            {paragraphs.length > 0 ? (
              paragraphs.map((para, idx) => (
                <p key={idx} style={{ fontSize: "1rem", lineHeight: 1.75, color: "var(--civiq-text)" }}>
                  {para}
                </p>
              ))
            ) : (
              <p style={{ fontSize: "0.95rem", color: "var(--civiq-text-muted)" }}>{article.summary}</p>
            )}
          </article>

          {/* Civic Context & Takeaways (only when present in backend response) */}
          {(article.background ||
            article.whyItMatters ||
            article.whoIsAffected ||
            (Array.isArray(article.keyTakeaways) && article.keyTakeaways.length > 0) ||
            (Array.isArray(article.importantFacts) && article.importantFacts.length > 0)) && (
            <div className="grid-2">
              {(article.background || article.whyItMatters || article.whoIsAffected) && (
                <div className="civiq-card" style={{ display: "flex", flexDirection: "column", gap: "0.9rem" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                    <BookOpenIcon size={19} />
                    <h2 className="civiq-h3">Context & Civic Significance</h2>
                  </div>

                  {article.background && (
                    <div>
                      <strong style={{ fontSize: "0.85rem", color: "var(--civiq-navy)" }}>Background</strong>
                      <p style={{ fontSize: "0.88rem", color: "var(--civiq-text-muted)", lineHeight: 1.6, marginTop: "0.2rem" }}>
                        {article.background}
                      </p>
                    </div>
                  )}

                  {article.whyItMatters && (
                    <div>
                      <strong style={{ fontSize: "0.85rem", color: "var(--civiq-navy)" }}>Why It Matters</strong>
                      <p style={{ fontSize: "0.88rem", color: "var(--civiq-text-muted)", lineHeight: 1.6, marginTop: "0.2rem" }}>
                        {article.whyItMatters}
                      </p>
                    </div>
                  )}

                  {article.whoIsAffected && (
                    <div>
                      <strong style={{ fontSize: "0.85rem", color: "var(--civiq-navy)" }}>Who Is Affected</strong>
                      <p style={{ fontSize: "0.88rem", color: "var(--civiq-text-muted)", lineHeight: 1.6, marginTop: "0.2rem" }}>
                        {article.whoIsAffected}
                      </p>
                    </div>
                  )}
                </div>
              )}

              {((Array.isArray(article.keyTakeaways) && article.keyTakeaways.length > 0) ||
                (Array.isArray(article.importantFacts) && article.importantFacts.length > 0)) && (
                <div className="civiq-card-cream" style={{ display: "flex", flexDirection: "column", gap: "0.9rem" }}>
                  {Array.isArray(article.keyTakeaways) && article.keyTakeaways.length > 0 && (
                    <div>
                      <h3 className="civiq-h3" style={{ fontSize: "1rem", marginBottom: "0.45rem" }}>
                        Key Takeaways
                      </h3>
                      <ul style={{ paddingLeft: "1.15rem", display: "flex", flexDirection: "column", gap: "0.35rem", fontSize: "0.88rem", color: "var(--civiq-text)" }}>
                        {article.keyTakeaways.map((point, idx) => (
                          <li key={idx}>{point}</li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {Array.isArray(article.importantFacts) && article.importantFacts.length > 0 && (
                    <div>
                      <h3 className="civiq-h3" style={{ fontSize: "1rem", marginBottom: "0.45rem" }}>
                        Verified Facts
                      </h3>
                      <ul style={{ paddingLeft: "1.15rem", display: "flex", flexDirection: "column", gap: "0.35rem", fontSize: "0.88rem", color: "var(--civiq-text)" }}>
                        {article.importantFacts.map((fact, idx) => (
                          <li key={idx}>{fact}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              )}
            </div>
          )}

          {/* Tags */}
          {Array.isArray(article.tags) && article.tags.length > 0 && (
            <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "0.45rem" }}>
              <span style={{ fontSize: "0.82rem", fontWeight: 700, color: "var(--civiq-navy)" }}>Topics:</span>
              {article.tags.map((tag) => (
                <span key={tag} className="civiq-badge civiq-badge-muted" style={{ fontSize: "0.74rem" }}>
                  #{tag}
                </span>
              ))}
            </div>
          )}

          {/* Related News */}
          <div>
            <SectionHeading
              kicker="Related Coverage"
              title="Related Articles"
              actionHref="/news"
              actionLabel="Browse All News"
            />
            {related.length === 0 ? (
              <EmptyState
                title="No related articles available"
                message="No other published articles are currently linked to this category or topic."
                actionHref="/news"
                actionLabel="Back to News Feed"
              />
            ) : (
              <div className="grid-3">
                {related.map((rel) => (
                  <article
                    key={rel._id || rel.slug}
                    className="civiq-card civiq-card-hover"
                    style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", gap: "0.75rem" }}
                  >
                    <div>
                      {rel.category?.name && (
                        <span className="civiq-badge civiq-badge-muted" style={{ fontSize: "0.72rem", marginBottom: "0.45rem" }}>
                          {rel.category.name}
                        </span>
                      )}
                      <h3 className="civiq-h3" style={{ fontSize: "1.02rem", marginBottom: "0.4rem" }}>
                        <Link href={`/news/${rel.slug}`} style={{ color: "var(--civiq-navy)" }}>
                          {rel.title}
                        </Link>
                      </h3>
                      <p style={{ fontSize: "0.86rem", color: "var(--civiq-text-muted)", lineHeight: 1.5 }}>
                        {rel.summary}
                      </p>
                    </div>
                    <Link
                      href={`/news/${rel.slug}`}
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "0.35rem",
                        fontSize: "0.84rem",
                        fontWeight: 700,
                        color: "var(--civiq-red)",
                      }}
                    >
                      <span>Read Article</span>
                      <ArrowRightIcon size={14} />
                    </Link>
                  </article>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
