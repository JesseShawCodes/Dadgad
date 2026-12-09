"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Loading from "../../components/Loading";
import SharedBracketView from "../../components/SharedBracketView";
import { ApiClientError, fetchBracketDetail } from "../../api/client";

type BracketDetail = {
  id?: number | string;
  artist_name?: string;
  is_completed?: boolean;
  bracket?: Record<string, unknown>;
  championship?: Record<string, unknown>;
  champion?: unknown;
};

export default function SharedBracketPage() {
  const params = useParams();
  const bracketId = Array.isArray(params?.id) ? params.id[0] : params?.id;
  const [detail, setDetail] = useState<BracketDetail | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!bracketId) {
      setError("Missing bracket id");
      setLoading(false);
      return;
    }

    let cancelled = false;
    setLoading(true);
    setError(null);

    fetchBracketDetail(bracketId)
      .then((data) => {
        if (!cancelled) {
          setDetail(data as BracketDetail);
        }
      })
      .catch((err: unknown) => {
        if (cancelled) {
          return;
        }
        if (err instanceof ApiClientError) {
          setError(err.message || "Bracket not found");
        } else {
          setError("Unable to load this bracket");
        }
      })
      .finally(() => {
        if (!cancelled) {
          setLoading(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [bracketId]);

  if (loading) {
    return (
      <div className="container py-4">
        <Loading message="Loading shared bracket..." />
      </div>
    );
  }

  if (error) {
    return (
      <div className="container py-4">
        <h1 className="h3">Shared bracket</h1>
        <p className="text-danger" role="alert">
          {error}
        </p>
      </div>
    );
  }

  return (
    <div className="container py-4">
      <SharedBracketView detail={detail} />
    </div>
  );
}
